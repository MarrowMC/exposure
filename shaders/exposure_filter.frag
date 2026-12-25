#version 450

// Clean-room fullscreen camera filter post-pass for Exposure on Marrow Renderpearl
// (Vulkan and native Metal 3 via SPIRV-Cross).
// Paired with Marrow's built-in fullscreen.vert on a color-only RenderPassLayout.
// Covers all 19 upstream Exposure post-effect filters (color processor, invert,
// and BSOD mosaic/bit-quantize) via a single 48-byte push-constant block.

layout(set = 0, binding = 0, std140) uniform FrameUbo {
    mat4 viewProj;
    vec4 camPosFov;
    vec4 viewportTimePt; // (width, height, timeSec, partialTick)
    vec4 camRotRd;
    vec4 pad;
} u0;

layout(set = 0, binding = 1) uniform sampler2D u1; // MRHI_HANDLE_SCENE_COLOR_COPY

layout(push_constant) uniform FilterPush {
    vec4 mulSat;      // (mul.r, mul.g, mul.b, saturation)
    vec4 addContrast; // (add.r, add.g, add.b, contrast)
    vec4 extra;       // (invertAmount, mosaicSize, bitResolution, bwMix)
} pc;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 outColor;

void main() {
    vec2 uv = clamp(vUv, vec2(0.0), vec2(1.0));
    float mosaic = pc.extra.y;
    if (mosaic > 1.0) {
        vec2 vp = max(u0.viewportTimePt.xy, vec2(1.0));
        vec2 cell = floor((uv * vp) / mosaic) * mosaic + vec2(0.5 * mosaic);
        uv = clamp(cell / vp, vec2(0.0), vec2(1.0));
    }

    vec3 rgb = clamp(textureLod(u1, uv, 0.0).rgb, vec3(0.0), vec3(1.0));
    rgb = rgb * pc.mulSat.rgb + pc.addContrast.rgb;

    float luma = dot(rgb, vec3(0.3, 0.59, 0.11));
    rgb = (rgb - vec3(luma)) * pc.mulSat.w + vec3(luma);
    rgb = (rgb - vec3(0.5)) * pc.addContrast.w + vec3(0.5);

    float invAmt = clamp(pc.extra.x, 0.0, 1.0);
    if (invAmt > 0.0001) {
        rgb = mix(rgb, vec3(1.0) - rgb, invAmt);
    }

    float bwMix = clamp(pc.extra.w, 0.0, 1.0);
    if (bwMix > 0.0001) {
        float g = dot(rgb, vec3(0.299, 0.587, 0.114));
        rgb = mix(rgb, vec3(g), bwMix);
    }

    float res = pc.extra.z;
    if (res > 1.0) {
        rgb = floor(clamp(rgb, vec3(0.0), vec3(1.0)) * res + vec3(0.5)) / res;
    }

    outColor = vec4(clamp(rgb, vec3(0.0), vec3(1.0)), 1.0);
}

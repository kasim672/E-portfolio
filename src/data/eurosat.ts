// Test accuracy, mean of seeds 0-2, linear probe on frozen features.
// Source: eurosat-foundation-model-label-efficiency/docs/results.md
export type Split = 'random' | 'spatial'

export type Backbone = {
  id: string
  arch: string
  pretraining: 'SSL4EO' | 'ImageNet'
  bands: '13 bands' | 'RGB'
  acc: Record<Split, readonly [number, number, number, number]>
}

export const fractions = ['1%', '5%', '10%', '100%'] as const
export const labelCounts = [163, 810, 1620, 16200] as const

export const backbones: readonly Backbone[] = [
  { id: 'r50_ssl4eo_13', arch: 'ResNet-50', pretraining: 'SSL4EO', bands: '13 bands', acc: { random: [0.94, 0.965, 0.972, 0.985], spatial: [0.939, 0.95, 0.957, 0.974] } },
  { id: 'r50_ssl4eo_rgb', arch: 'ResNet-50', pretraining: 'SSL4EO', bands: 'RGB', acc: { random: [0.918, 0.951, 0.959, 0.98], spatial: [0.904, 0.937, 0.943, 0.957] } },
  { id: 'vit_ssl4eo_13', arch: 'ViT-S/16', pretraining: 'SSL4EO', bands: '13 bands', acc: { random: [0.932, 0.959, 0.965, 0.979], spatial: [0.93, 0.949, 0.955, 0.967] } },
  { id: 'r50_imagenet_rgb', arch: 'ResNet-50', pretraining: 'ImageNet', bands: 'RGB', acc: { random: [0.85, 0.92, 0.931, 0.963], spatial: [0.849, 0.899, 0.909, 0.929] } },
  { id: 'r50_imagenet_13', arch: 'ResNet-50', pretraining: 'ImageNet', bands: '13 bands', acc: { random: [0.789, 0.888, 0.906, 0.94], spatial: [0.779, 0.839, 0.857, 0.887] } },
  { id: 'vit_imagenet_rgb', arch: 'ViT-S/16', pretraining: 'ImageNet', bands: 'RGB', acc: { random: [0.886, 0.934, 0.942, 0.961], spatial: [0.837, 0.883, 0.897, 0.92] } },
  { id: 'vit_imagenet_13', arch: 'ViT-S/16', pretraining: 'ImageNet', bands: '13 bands', acc: { random: [0.867, 0.922, 0.933, 0.952], spatial: [0.833, 0.894, 0.9, 0.922] } },
]

/** Accuracy axis lower bound used by the bar chart (stated in the UI). */
export const AXIS_MIN = 0.75

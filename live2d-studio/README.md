# 立绘工作室

网页 Live2D 工作室，改编自 [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)（GNU AGPL-3.0）。完整许可证见 `LICENSE`，修改说明见 `public/NOTICE.txt`。

默认角色「圆圆」是本仓库原创的几何占位图层，不是语核酱。上游角色立绘、分层 PNG、`rig.json` 与文档展示图（CC BY-NC-ND 4.0）没有包含在这里。

每个部件可以在图层面板里换成自己的 PNG / WebP / JPEG。图片按该部件原来的位置贴上，并可用左右、上下、缩放微调。替换保存在浏览器 IndexedDB，不会上传。

## 构建

静态产物输出到 `../games/live2d-studio/`（相对路径，给 GitHub Pages 用）。

```bash
npm install
npm run placeholder   # 重新生成占位部件
npm run build
```

MediaPipe 人脸模型在 `public/mediapipe/`，许可证为 Apache-2.0。

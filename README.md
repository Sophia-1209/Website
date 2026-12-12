# 苏若水 · 骑手作品集

双击 `index.html` 即可离线浏览。首次进入为英文，页首可切换中文。复制或托管时请保留整个文件夹结构。

## 更换摄影与比赛视频

- **首屏封面**：在 `index.html` 的 `.hero-art` 中把图片路径换为本人的横幅照片，并更新 `.cover-credit` 中的署名与链接。建议选骑手在画面右侧、左侧留有空间的横图。手机端取景位置由 `style.css` 中的 `.hero-art img` 控制。
- **比赛和训练**：把文件放入 `media/`，在 `media.js` 将 `round.src` 设为视频路径（如 `media/round.mp4`），把 `training.src` 设为训练照片路径（如 `media/training.jpg`）。通过 `altEn`、`altZh` 填写照片描述。字幕可填入 `captionsEn`、`captionsZh`，采用 WebVTT 格式。配置完成后刷新，实拍资料会取代占位摄影和待补充标签。
- **马房手记**：在 `.stable-image` 中替换图片路径，并更新图片署名。
- **双语正文**：`index.html` 中的可见文字为英文，对应元素的 `data-zh` 为中文。

## 参考与素材

页面布局参考 [Sophia Hill Equestrian](https://sophiahillequestrian.com/)。下列照片用于暂时代替实拍素材，图中人物和马匹均为示意。

| 位置 | 摄影 | 来源 |
| --- | --- | --- |
| 首屏 | Gustavo Fring | [Pexels 原图](https://www.pexels.com/photo/woman-in-white-shirt-riding-a-horse-4895011/) |
| 比赛视频封面 | Андрей | [Pexels 原图](https://www.pexels.com/photo/an-equestrian-in-action-10932276/) |
| 训练场地 | Dreamscolor Media | [Pexels 原图](https://www.pexels.com/photo/horse-jumping-obstacle-on-sand-18966701/) |
| 马房手记 | Anastasia Shuraeva | [Pexels 原图](https://www.pexels.com/photo/a-horse-in-the-stable-7671245/) |

字体 Cormorant Garamond 的许可保存在 `assets/FONT-LICENSE.txt`。

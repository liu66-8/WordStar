# 音频资源放置说明

本项目优先播放本地音频，回退到系统语音合成。

## 目录要求

请把单词发音文件放到以下任一目录：

- `assets/audio/`
- `audio/`

## 文件命名规则

文件名需要与单词标准化后的结果一致：

- 全部小写
- 空格变成下划线 `_`
- 去掉英文引号 `'` 和 `’`
- 只保留字母、数字和下划线

例如：

- `apple` -> `assets/audio/apple.mp3`
- `teacher's desk` -> `assets/audio/teachers_desk.mp3`
- `English book` -> `assets/audio/english_book.mp3`
- `go to school` -> `assets/audio/go_to_school.mp3`

## 支持格式

代码会依次尝试：

- `.mp3`
- `.wav`
- `.ogg`

## 建议

如果你想让安装包在手机或受限环境里也稳定发音，最好给常用单词都准备本地音频文件。

本地音频不存在时，程序会自动回退到系统语音合成。
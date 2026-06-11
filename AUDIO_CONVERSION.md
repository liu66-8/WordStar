# 批量转换 wav 为 mp3

本项目已经提供了批量转换脚本，方便你在本机安装 `ffmpeg` 后一次性把所有 `wav` 音频转成 `mp3`。

## 前提条件

1. 安装 `ffmpeg`
2. 确保 `ffmpeg` 已加入系统 `PATH`

## 使用方法

### 方式一 直接运行 PowerShell 脚本

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\convert-audio.ps1
```

### 方式二 使用批处理脚本

```bat
.\tools\convert-audio.bat
```

### 方式三 使用 npm 脚本

```bash
npm run audio:mp3
```

## 输出目录

脚本会把生成的 `mp3` 输出到：

- `assets/audio-mp3/`

## 说明

- 原始 `wav` 文件不会被删除
- 默认编码比特率为 `96k`
- 如需更高音质，可以修改脚本里的 `Bitrate` 参数
- 如果某个文件转换失败，脚本会立即停止并报错
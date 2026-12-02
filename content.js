window.RESUME_DATA = {
  profile: {
    name: "姜皓扬",
    age: 24,
    englishName: "Haoyang Jiang",
    role: "AI 算法实习生",
    location: "浙江 · 嘉兴",
    email: "jhy8636257@163.com",
    phone: "13941936257",
    school: "大连交通大学",
    major: "计算机科学与技术",
    degree: "硕士",
    enrollment: "2025.08 入学",
    expectedGraduation: "2028.05",
    undergraduate: {
      school: "渤海大学",
      major: "软件工程",
      period: "2020—2024 年"
    },
    summary: "围绕视频生成模型、世界模型、数字人以及目标检测开展学习与项目实践，也参与过游戏运维运营和软件开发，希望把模型能力带入真实业务场景。"
  },
  skills: [
    {
      icon: "layers",
      title: "世界模型",
      description: "围绕相机—手势联合控制，开展条件建模、因果适配、少步蒸馏与效果偏好对齐，支持连续交互生成。",
      tags: ["LTX", "LoRA", "PRoPE", "Self-Forcing", "DMD", "Flow-GRPO", "VideoAlign"]
    },
    {
      icon: "sparkles",
      title: "生成式 AI",
      description: "参与视频与语音驱动数字人生成，实践 VAE 与 DiT 建模、参数体系适配和推理优化。",
      tags: ["VAE", "DiT", "FLAME", "LivePortrait", "TensorRT"]
    },
    {
      icon: "scan",
      title: "计算机视觉",
      description: "围绕目标检测、视频跟踪与场景几何标注开展实践，处理遮挡、目标关联与数据筛选。",
      tags: ["DiffuDETR", "RT-DETR", "YOLO", "ByteTrack", "VGGT"]
    },
    {
      icon: "bot",
      title: "多模态应用与 Agent",
      description: "使用 CLIP 开展图文对齐与零样本识别，实践 Skill 调用与智能体搭建。",
      tags: ["CLIP", "图文对齐", "零样本识别", "工具调用", "智能体搭建"]
    }
  ],
  certificates: [
    "英语六级",
    "全国计算机等级二级",
    "软考中级软件设计师",
    "普通话一级乙等"
  ],
  experiences: [
    {
      company: "巨人网络",
      shortName: "巨人网络",
      role: "AI 多模态算法实习生",
      period: "2026.07 — 2026.11",
      label: "WORLD MODEL / MULTIMODAL AI",
      summary: "交互式世界模型算法研究，围绕相机—手势联合控制、因果生成与少步蒸馏、效果偏好对齐及数据采集标注开展工作。",
      bullets: [
        "数据标注与筛选：使用 ViPE、VGGT 完成相机标注，利用 MoGe2 估计深度，并通过重投影一致性筛选样本；使用 WiLoR、HandFlow 提取手部关键点并进行筛选。",
        "相机—手势联合控制：基于 LTX 等视频生成模型，引入相机 LoRA，通过 PRoPE 将相机内参和相对外参融入 DiT 自注意力，实现连续视角控制；新增手势 LoRA 与条件适配模块，融合骨架视频 VAE 视觉特征和 182 维动作信息的时序特征，并对齐到对应潜帧，实现相机—手势协同控制。",
        "因果适配与蒸馏：联合训练相机与手势双分支构建联合控制教师，完成块因果适配与 Self-Forcing DMD 蒸馏，得到每块四步去噪的因果学生模型。",
        "效果偏好对齐：使用 VideoAlign 作为奖励模型，结合 Flow-GRPO 进行后训练，围绕画面质量与动作—文本一致性开展效果偏好对齐。",
        "数据采集与验收：对接外包团队，制定交互式世界模型所需的数据采集要求，跟进交付并完成验收。"
      ],
      tags: ["交互式世界模型", "LoRA", "PRoPE", "Self-Forcing", "DMD", "Flow-GRPO", "VideoAlign"]
    },
    {
      company: "上海邻境网络有限公司",
      shortName: "邻境网络",
      role: "AI 算法实习生",
      period: "2026.01 — 2026.04",
      label: "AI / DIGITAL HUMAN",
      summary: "参与数字人虚拟直播底层算法升级，围绕视频驱动、语音驱动和业务场景优化模型。",
      bullets: [
        "参与 3DMM 至 FLAME 的框架与参数体系升级，优化已有功能并修复代码逻辑。",
        "结合虚拟直播业务需求，实践基于 wrap 的视频驱动换脸与基于 VAE + DiT 的语音驱动人物生成。",
        "根据业务场景开展模型优化、蒸馏和效果调优，使用 Codex、Claude Code 及 Skill 辅助开发。"
      ],
      tags: ["FLAME", "VAE + DiT", "数字人", "模型优化"]
    },
    {
      company: "网易（杭州）",
      badge: "本科",
      shortName: "网易",
      role: "游戏运维运营工程师",
      period: "2024.12 — 2025.09",
      label: "GAME / OPERATIONS",
      summary: "参与《我的世界》《蛋仔派对》游戏运维业务，结合运行监控、数据分析与用户流程处理问题。",
      bullets: [
        "跟进游戏日常运行问题，开展 Bug 监控、排查及数据流分析，参与制定与发布用户侧 SOP。",
        "通过游戏活动调整、回流体系完善和服务端调整，游戏 DAU 与付费提升超 5%，私域付费转化率提升 20%。",
        "与团队提前两个月完成组内年度目标。"
      ],
      tags: ["运行监控", "数据分析", "SOP", "游戏运营"]
    }
  ],
  projects: [
    {
      id: "toucheworld",
      number: "01",
      title: "TouchéWorld｜相机—手势联合控制的第一视角交互式世界模型",
      category: "交互式世界模型",
      summary: "基于 LTX-2.5 构建连续相机与手部动作联合控制的视频世界模型，支持从单张场景图出发，随用户控制更新进行分块在线生成；进一步使用 Flow-GRPO 与 VideoAlign 奖励模型开展画面质量及动作—文本一致性的偏好对齐，探索第一视角导航与手—物体交互。",
      stack: ["LTX-2.5", "DiT", "PRoPE", "双分支 LoRA", "Self-Forcing", "DMD", "Flow-GRPO", "VideoAlign"],
      metric: {
        value: "+2.82 dB",
        label: "教师 PSNR · EgoStandard-200"
      },
      pipeline: ["场景图 / 文本初始化", "相机轨迹 / 手部动作", "双分支条件与 DiT", "块因果适配 / 四步蒸馏", "Flow-GRPO / VideoAlign 偏好对齐", "更新控制 / 连续生成"],
      detailsHeading: "主要工作",
      bullets: [
        "相机控制建模：基于 LTX-2.5，通过 PRoPE 按相机内参与相对外参变换自注意力中的 Q/K/V，使跨帧特征按相机几何关系关联，结合相机 LoRA 实现连续视角控制。",
        "手势条件建模：将手部骨架视频经冻结 VAE 编码为视觉特征，将 182 维动作信息经时序编码器提取为运动特征，并对齐到对应潜帧，通过手势 LoRA 与条件适配模块实现相机—手势协同控制。",
        "数据流水线：构建包含 40,958 段第一视角视频的相机—手部联合监督数据，完成缺失标注补全、重投影一致性与多模型估计一致性筛选，统一视频、相机轨迹和手部动作的时间对齐及裁剪缩放坐标。",
        "因果化与蒸馏：完成“双向联合控制教师 → 块因果适配 → 四步因果学生”的训练流程，结合块内双向、块间因果注意力、手部条件时间可见范围约束与 Self-Forcing DMD，得到每视频块四步去噪、可持续接收更新控制的学生模型。",
        "效果偏好对齐：使用 VideoAlign 作为奖励模型，结合 Flow-GRPO 进行后训练，围绕生成画面质量与动作—文本一致性优化效果偏好。",
        "评测与消融：构建 TouchéBench，从手部运动跟随、相机—手势协同、在线干预响应与物体响应四个维度开展评测，比较教师、块因果模型与四步学生，并分析手部区域加权监督对动作跟随和交互表现的影响。"
      ],
      resultHighlights: [
        { label: "双向教师 · EgoStandard-200", value: "19.18 dB PSNR", detail: "较相机单条件 SolarWM 提升 2.82 dB。" },
        { label: "双向教师 · EgoStandard-200", value: "0.345 LPIPS", detail: "相机单条件 SolarWM 为 0.494。" },
        { label: "双向教师 · HOI4D-200", value: "65.8% PCK@0.2", detail: "手部区域加权监督：58.7% → 65.8%，增加 7.1 个百分点。" }
      ],
      futureIntro: "围绕三维手部表示与手—物体交互，拟进一步验证以下方向。",
      futureDirections: [
        {
          title: "三维关节的局部条件注入",
          text: "分别编码各关节的三维位置、深度与关节身份，结合相机投影及裁剪缩放变换，对齐并注入对应的视频 latent 邻域。拟结合可见性与遮挡约束，验证对手指三维结构和局部运动跟随的作用。"
        },
        {
          title: "补充手臂运动条件",
          text: "在现有手部关键点与轨迹条件上，引入肘部、前臂方向和手腕运动，提供更完整的上肢运动上下文，探索手臂—手部姿态协同与运动连续性。"
        },
        {
          title: "引入交互物体轨迹",
          text: "当前主要直接注入手部关键点及轨迹，物体响应缺少显式控制。后续尝试加入交互物体的运动轨迹，研究手部动作与物体响应的一致性，以及接触与遮挡变化下的交互稳定性。"
        }
      ],
      futureEvaluation: "后续通过逐项消融，分别比较关节局部注入、手臂条件与物体轨迹条件，观察手部跟随、相机—手势协同、物体响应及新增训练与推理开销。"
    },
    {
      id: "digital-human",
      number: "02",
      title: "视频驱动与音频驱动的数字人生成系统",
      category: "生成式 AI",
      summary: "面向虚拟直播与人像动画，参与视频驱动和音频驱动数字人生成链路的适配与优化。基于 LivePortrait 进行人物运动迁移与画面重建，基于 SoulX-FlashHead 进行音频条件视频生成，并结合轻量化与推理部署优化降低运行开销。",
      stack: ["PyTorch", "LivePortrait", "Warping / SPADE", "SoulX-FlashHead", "VAE / DiT", "wav2vec2", "TensorRT", "量化 / 蒸馏 / 剪枝"],
      metric: {
        value: "约 4×",
        label: "整体推理提速"
      },
      pipelineGroups: [
        {
          title: "视频驱动 · LivePortrait",
          steps: ["源人像 / 驱动视频", "外观体特征 / 隐式关键点", "相对运动 / Dense Motion", "特征 Warping / SPADE", "裁剪贴回与视频输出"]
        },
        {
          title: "音频驱动 · SoulX-FlashHead",
          steps: ["参考图像 / 驱动语音", "VAE latent / wav2vec2", "音频对齐 / Cross Attention", "DiT flow 预测 / 分块采样", "VAE 解码 / 历史帧复用"]
        }
      ],
      bullets: [
        "视频驱动与运动迁移：基于 LivePortrait 提取源人像的外观体特征和隐式三维关键点，利用驱动视频的相对姿态、表情、尺度与位移变化构造目标运动，经 Dense Motion、特征 Warping 和 SPADE 解码重建人像帧。",
        "细节控制与画面合成：结合 Stitching、眼部与唇部 Retargeting 调整关键点偏移，衔接人脸裁剪、驱动跟踪和逆仿射贴回，在保留源人像外观的同时控制眼嘴动作与原画面衔接。",
        "音频条件生成：基于 SoulX-FlashHead，将参考图像编码为视频 VAE latent，利用 wav2vec2 提取并对齐音频特征，通过音频 Cross Attention 为 DiT 提供条件，预测视频 latent 的 flow，再经采样更新与 VAE 解码生成说话人像。",
        "跨块连续生成：复用参考图 latent、滑动音频上下文和上一块尾帧的历史 latent，在各采样步固定历史前缀，并通过重叠帧处理衔接新生成片段，支持分块连续输出。",
        "轻量化与推理部署：结合量化、模型蒸馏、剪枝和 TensorRT 推理加速降低运行开销，支持 RTX 3060 环境运行，整体推理速度提升约 4 倍。"
      ]
    },
    {
      id: "diffusion-detection",
      number: "03",
      title: "FLARE｜融合频谱与边界线索的流匹配目标检测",
      category: "目标检测",
      summary: "面向遥感与无人机图像中的小目标、密集实例和遮挡边界，基于 DiffuDETR 构建 FLARE，结合前景引导细节增强（FGDE）、渐进式分布细化（PDR）与候选对齐边界证据（CABE），通过三轮共享权重的框状态更新完成检测，并在 DIOR 与 VisDrone2019-DET 上验证。",
      stack: ["DiffuDETR", "Flow Matching", "FGDE", "PDR", "CABE", "DIOR", "VisDrone2019-DET"],
      metric: {
        value: "+0.72 AP",
        label: "DIOR · 较匹配多尺度基线"
      },
      pipeline: ["遥感 / 无人机图像", "FGDE 前景引导细节", "PDR 候选偏移分布", "CABE 边界证据校正", "三轮更新 / 分类 NMS 合并"],
      bullets: [
        "前景引导细节增强（FGDE）：通过多尺度局部参考提取浅层细节残差，按前景概率加权后注入检测特征与解码器查询，补充小目标纹理和定位线索。",
        "渐进式分布细化（PDR）：为候选框四条边预测离散偏移分布，以期望解码得到细化边界，并在三轮更新中逐步提高细化框在端点中的权重，推进后续框状态。",
        "候选对齐边界证据（CABE）：按候选偏移对应的边界位置采样外观与内外对比特征，校正偏移分布；解码后重新读取细化边界，以 IoU 监督校准分类分数。",
        "三轮共享与序列监督：复用图像特征及六层解码器参数，对每轮预测分别匹配并施加检测、分布和边界证据监督，推理时合并三轮输出并进行分类 NMS。",
        "跨数据集验证：DIOR 达到 57.47 AP、20.93 APs，较匹配多尺度基线分别提升 0.72 和 1.41；VisDrone2019-DET 的完整配置达到 32.86 AP，较基线提升 3.53。"
      ],
      resultHighlights: [
        { label: "DIOR", value: "57.47 AP", detail: "较匹配多尺度基线 56.75 AP 提升 0.72。" },
        { label: "VisDrone2019-DET", value: "32.86 AP", detail: "完整配置较基线 29.33 AP 提升 3.53。" },
        { label: "DIOR 配置参数量", value: "59.46 M", detail: "对应基线为 58.06 M，采用三轮共享权重。" }
      ]
    },
    {
      id: "fish-recognition",
      number: "04",
      title: "基于 YOLO + CLIP 的稀有鱼类视频识别",
      category: "多模态识别",
      summary: "面向水下视频中鱼类遮挡、复杂背景和稀有物种样本不足，构建 YOLO 检测、ByteTrack 跟踪与 CLIP 图文匹配的识别链路。结合目标级缓存、批量分类和跨帧投票，对同一鱼体轨迹复用类别结果，兼顾识别稳定性与计算开销。",
      stack: ["YOLO", "ByteTrack", "CLIP", "图文对齐", "目标级缓存", "批量推理", "多帧投票"],
      metric: {
        value: "5 张",
        label: "单轨迹缓存 / 聚合投票"
      },
      pipeline: ["YOLO 目标定位", "ByteTrack 轨迹关联", "5 张跨帧 ROI 缓存", "CLIP 批量图文匹配", "聚合投票 / 标签复用"],
      detailsHeading: "主要工作",
      bullets: [
        "检测与识别解耦：通过 YOLO 定位鱼类候选目标并裁剪局部 ROI，将鱼体定位与物种判别拆成独立环节，减少整帧复杂背景对后续语义匹配的干扰。",
        "图文语义对齐：利用 CLIP 编码局部鱼体图像与候选鱼种文本，计算余弦相似度，在预设物种集合中进行零样本匹配；通过维护候选文本库支持稀有类别的识别扩展。",
        "轨迹关联与时序缓存：通过 ByteTrack 维护目标轨迹 ID，将同一轨迹中的鱼体切片关联到目标级缓存，收集 5 张跨帧局部图像，以多帧信息缓解姿态变化、局部遮挡和水下噪声带来的单帧波动。",
        "批量分类与标签复用：缓存达到阈值后，批量送入 CLIP 进行匹配与多帧聚合投票，将类别结果绑定到对应轨迹；跟踪持续期间复用识别标签，减少对同一目标重复运行 CLIP 的开销。"
      ],
      futureIntro: "围绕类别缓存的误差传播、水下细粒度区分与候选库之外的识别边界，拟进一步验证以下方向。",
      futureDirections: [
        {
          title: "缓存更新与按需重识别",
          text: "拟结合轨迹中断、检测置信度变化与低频 CLIP 抽检，发现并更新不可靠的类别缓存，比较错误标签持续时间、识别稳定性与额外调用开销。"
        },
        {
          title: "候选库之外的拒识",
          text: "在候选物种文本匹配之外，尝试结合相似度阈值、候选分数间隔和跨帧一致性，输出“未知 / 待确认”状态，评估候选库外物种被强制归入已知类别的问题。"
        },
        {
          title: "水下域与小样本适配",
          text: "先比较鱼种名称与可见外观描述等文本提示，再评估冻结 CLIP 特征加轻量分类器、CLIP-Adapter 等小样本适配路线，分析细粒度区分、标注需求与部署成本。"
        }
      ],
      futureEvaluation: "后续通过消融比较单帧识别、多帧聚合、轨迹标签复用与按需重识别，统计轨迹级分类正确率、类别抖动、未知类误接受率、CLIP 调用次数及端到端时延。"
    }
  ],
  publications: [
    {
      id: "toucheworld",
      title: "TouchéWorld",
      subtitle: "相机—手势联合控制的第一视角交互式世界模型",
      venue: "CVPR 2027",
      status: "在投",
      authors: [],
      links: [
        { label: "项目主页", url: "https://haoyangjang.github.io/toucheworld/" },
        { label: "论文详情", url: "assets/toucheworld-paper-20261104.pdf" }
      ],
      summary: "基于 LTX-2.5／SolarWM 视频生成模型，在同一 DiT 主干上构建相机 LoRA 与手势 LoRA 双分支适配框架。以初始场景图和文本初始化环境，通过连续相机轨迹与手部动作共同控制后续视频，形成“探索—交互—反馈”的在线生成流程。",
      tags: ["世界模型", "第一视角交互", "DiT", "双分支 LoRA", "Self-Forcing", "DMD 蒸馏"],
      highlights: [
        { value: "40,958", label: "联合训练视频", detail: "段第一视角视频" },
        { value: "19.18 dB", label: "双向教师 PSNR", detail: "EgoStandard-200" },
        { value: "4 步", label: "因果学生去噪", detail: "每视频块" }
      ],
      contributions: [
        {
          title: "相机控制分支",
          text: "复用 SolarWM 预训练相机 LoRA，通过 PRoPE 将相机内参和相对外参对应的几何关系融入视频自注意力，保留连续视角控制能力。在新增手势条件时冻结相机适配器，复用已有导航能力，降低联合控制训练的适配成本。"
        },
        {
          title: "手势控制分支",
          text: "新增手势 LoRA 及双路条件适配模块，将骨架视频经冻结 VAE 编码后的空间特征，与数值手部动作经线性层、残差时间卷积提取的运动特征共同融合至 DiT 输入。采用零初始化输出投影，使新增条件残差从零开始学习；结合归一化手部区域加权损失，增强局部手势监督，同时保留全画面生成目标。"
        },
        {
          title: "相机—手部联合监督数据",
          text: "构建包含 40,958 段第一视角视频的联合训练数据，完成缺失相机与手部标注补全，通过重投影一致性、轨迹质量及多模型估计一致性筛选样本。统一视频、相机轨迹和手部动作的时间对齐及裁剪缩放坐标，覆盖交互、手部入镜和静态场景。"
        },
        {
          title: "因果适配与少步蒸馏",
          text: "完成“双向联合控制教师 → 块因果模型 → 四步因果学生”的训练路线。通过块内双向、块间因果注意力，以及手部条件的时间可见范围约束，适配在线生成。结合 Self-Forcing 自生成历史训练与非对称 DMD 蒸馏，获得每视频块四步去噪、可持续接收更新控制的学生模型。"
        },
        {
          title: "TouchéBench 交互评测基准",
          text: "围绕手部运动跟随、相机—手势协同、在线干预响应、物体响应四个维度设计评测。结合轨迹对齐、共享上下文下的动作干预、物体区域与位移分析，区分“手部姿态跟随正确”和“物体实际产生预期响应”，补充单纯视频画质指标。"
        }
      ],
      trainingRoute: ["双向联合控制教师", "块因果模型", "四步因果学生"],
      results: [
        { model: "双向联合控制教师", dataset: "EgoStandard-200", metric: "PSNR", value: "19.18 dB", comparison: "较相机单条件 SolarWM +2.82 dB" },
        { model: "双向联合控制教师", dataset: "EgoStandard-200", metric: "LPIPS", value: "0.345", comparison: "相机单条件 SolarWM：0.494" },
        { model: "双向联合控制教师", dataset: "HOI4D-200", metric: "PCK@0.2", value: "65.8%", comparison: "手部区域加权监督：58.7% → 65.8%，增加 7.1 个百分点" },
        { model: "四步因果学生", dataset: "EgoStandard-200", metric: "PSNR", value: "18.38 dB", comparison: "每视频块四步去噪" }
      ]
    },
    {
      id: "freqflow-detr",
      title: "FLARE",
      subtitle: "融合频谱与边界线索的流匹配目标检测",
      venue: "ICME 2027 · CCF C",
      status: "在投",
      authors: [],
      links: [{ label: "论文详情", url: "assets/flare-icme2027-paper.pdf" }],
      summary: "针对遥感与无人机图像中的小目标、密集实例及遮挡边界，FLARE 在 DiffuDETR 基础上结合前景引导细节增强（FGDE）、渐进式分布细化（PDR）和候选对齐边界证据（CABE），通过三轮共享权重的流式框更新完成检测。DIOR 达到 57.47 AP，VisDrone2019-DET 达到 32.86 AP。",
      tags: ["目标检测", "Flow Matching", "FGDE", "PDR", "CABE", "DIOR", "VisDrone2019-DET"],
      highlights: [
        { value: "57.47 AP", label: "DIOR", detail: "较匹配多尺度基线 +0.72 AP" },
        { value: "32.86 AP", label: "VisDrone2019-DET", detail: "完整配置较基线 +3.53 AP" },
        { value: "59.46 M", label: "DIOR 配置参数量", detail: "基线 58.06 M · 三轮共享权重" }
      ],
      contributions: [
        {
          title: "前景引导细节增强（FGDE）",
          text: "通过多尺度局部参考提取浅层细节残差，按前景概率加权后注入检测特征与解码器查询，为小目标补充局部纹理和定位线索。"
        },
        {
          title: "渐进式分布细化（PDR）",
          text: "为粗框四条边预测候选偏移分布，经证据校正后以期望解码细化边界。在三轮更新中逐步提高细化框在端点中的权重，并据此推进下一轮框状态，连接边界分布预测与流式几何更新。"
        },
        {
          title: "候选对齐边界证据（CABE）",
          text: "在每个候选边界及其内外邻域采样，结合外观与局部对比校正候选偏移的分布权重。细化框解码后，再读取其边界特征并以 IoU 监督校准分类分数，使图像证据同时参与定位和排序。"
        },
        {
          title: "三轮共享与跨数据集验证",
          text: "三轮复用图像特征和六层解码器参数，对预测序列分别匹配并施加监督。DIOR 使用匹配的多尺度训练协议比较模块组合；VisDrone2019-DET 比较完整检测器与训练配置，并报告 AP 及不同检测数量上限下的召回率。"
        }
      ],
      trainingRoute: ["ResNet-50 / COCO 初始化", "前景细节与候选框初始化", "三轮独立匹配 / 序列监督", "边界分布与证据校准损失", "EMA 验证 / 按 AP 选择权重"],
      detailsLabel: "研究方法与实验结果",
      resultsCaption: "FLARE：DIOR、VisDrone2019-DET 与模型参数量",
      resultsNote: "DIOR 采用匹配的多尺度训练协议，VisDrone 的提升比较完整检测器与训练配置。指标差值按论文中的未舍入结果计算。",
      results: [
        { model: "FLARE", dataset: "DIOR", metric: "AP", value: "57.47", comparison: "匹配多尺度基线 56.75，提升 0.72" },
        { model: "FLARE", dataset: "DIOR", metric: "AP75", value: "62.62", comparison: "较匹配多尺度基线提升 1.02" },
        { model: "FLARE", dataset: "DIOR", metric: "APs", value: "20.93", comparison: "基线 19.52，提升 1.41" },
        { model: "FLARE", dataset: "VisDrone2019-DET", metric: "AP", value: "32.86", comparison: "完整配置较基线 29.33 提升 3.53" },
        { model: "FLARE", dataset: "VisDrone2019-DET", metric: "AR100", value: "39.21", comparison: "基线 35.63" },
        { model: "FLARE", dataset: "VisDrone2019-DET", metric: "AR500", value: "50.99", comparison: "基线 46.76" },
        { model: "FLARE", dataset: "DIOR 配置", metric: "参数量", value: "59.46 M", comparison: "基线 58.06 M，增加 1.40 M" }
      ]
    }
  ]
};

/**
 * 小沼个人网站 - 数据配置文件
 * 所有网站内容都在这里集中管理，方便维护和更新
 * 
 * 使用说明：
 * 1. 修改个人信息时，只需要编辑对应的数据对象
 * 2. 添加新作品时，在 worksData 数组中添加新对象
 * 3. 发布新文章时，在 articlesData 数组中添加新对象
 * 4. 图片文件请放在 assets/images/ 文件夹中
 * 5. 保存文件后刷新网页即可看到更新
 */

// 个人简历数据
const resumeData = {
    // 个人基本信息
    name: "小沼",
    title: "AI训练师&设计师",
    
    // 个人简介（支持换行，使用 \n）
    intro: "我是一名兼具 AI 训练师与设计行业的从业者，擅长从 \"数据驱动\" 与 \"视觉表达\" 双维度落地 AI 相关项目。\n\n作为 AI 训练师，我熟悉数据标注全流程（需求拆解、规则文档撰写、质检验收）\n\n过往项目中，我常以 \"技术 + 设计\" 的复合视角解决问题，既能理解 AI 技术边界，又能将复杂功能转化为易懂的视觉与交互方案。期待未来能在 AI 产品落地、智能视觉设计等领域，为团队创造更多价值。",
    
    // 专业技能列表
    skills: [
        {
            name: "AI",
            level: "熟练",
            description: "用户界面设计，用户体验优化"
        },
        {
            name: "视觉设计",
            level: "熟练",
            description: "HTML, CSS, JavaScript, React"
        },
        {
            name: "视觉设计",
            level: "熟练",
            description: "品牌设计，插画，平面设计"
        },
        {
            name: "交互设计",
            level: "熟练",
            description: "原型设计，动效设计，用户研究"
        }
    ],
    
    // 工作经历
    experience: [
        {
            position: "AI训练师",
            company: "创意科技有限公司",
            period: "2025 - 至今",
            description: "负责公司所需的各种AI项目。"
        },
        {
            position: "视觉设计",
            company: "数字艺术工作室",
            period: "2024 - 2025",
            description: "专注于平面视觉和界面交互的设计，擅长将设计理念转化落地。"
        }
    ]
};

// 作品展示数据
const worksData = [
    // 在这里添加您的作品信息
    // 示例格式：
    // {
    //     id: 1,
    //     title: "作品标题",
    //     summary: "作品简介",
    //     description: "详细描述",
    //     image: "assets/images/work1.jpg",
    //     category: "design", // design, project, other
    //     tags: ["标签1", "标签2"],
    //     link: "#", // 项目链接
    //     date: "2024-01"
    // }
];

// 文章分享数据
const articlesData = [
    // 在这里添加您的文章信息
    // 示例格式：
    // {
    //     id: 1,
    //     title: "文章标题",
    //     summary: "文章摘要",
    //     date: "2024-01-01",
    //     category: "设计思考",
    //     link: "#",
    //     tags: ["标签1", "标签2"]
    // }
];

// 社交媒体数据
const socialData = [
    {
        name: "GitHub",
        description: "查看我的开源项目",
        url: "https://github.com", // 请替换为您的实际链接
        icon: "fab fa-github"
    },
    {
        name: "Dribbble",
        description: "浏览我的设计作品",
        url: "https://dribbble.com",
        icon: "fab fa-dribbble"
    },
    {
        name: "Behance",
        description: "完整的项目展示",
        url: "https://behance.net",
        icon: "fab fa-behance"
    },
    {
        name: "微信公众号",
        description: "设计思考与分享",
        url: "#", // 可以设置为二维码图片或其他链接
        icon: "fab fa-weixin"
    }
];

// 网站配置数据
const siteConfig = {
    // 网站基本信息
    siteName: "小沼",
    siteDescription: "探索深邃，发现美好",
    
    // 联系信息
    contact: {
        email: "hello@xiaonuma.com", // 请替换为您的实际邮箱
        phone: "+86 138-0000-0000", // 请替换为您的实际电话
        location: "中国·杭州" // 请替换为您的实际位置
    },
    
    // 网站设置
    settings: {
        // 是否启用背景音乐
        enableBackgroundMusic: false,
        // 默认语言
        defaultLanguage: "zh-CN",
        // 是否启用暗色模式切换
        enableDarkModeToggle: false
    }
};

/**
 * 数据更新指南：
 * 
 * 1. 更新个人信息：
 *    - 修改 resumeData 对象中的相应字段
 *    - name: 您的姓名
 *    - title: 您的职业标题
 *    - intro: 个人简介（可以写多行）
 * 
 * 2. 添加新技能：
 *    - 在 resumeData.skills 数组中添加新对象
 *    - 格式：{ name: "技能名称", level: "熟练程度", description: "技能描述" }
 * 
 * 3. 添加工作经历：
 *    - 在 resumeData.experience 数组中添加新对象
 *    - 格式：{ position: "职位", company: "公司", period: "时间段", description: "工作描述" }
 * 
 * 4. 添加新作品：
 *    - 在 worksData 数组中添加新对象
 *    - 将作品图片放在 assets/images/ 文件夹中
 *    - image 字段填写图片路径，如："assets/images/my-work.jpg"
 *    - category 可选值："design"、"project"、"other"
 * 
 * 5. 发布新文章：
 *    - 在 articlesData 数组中添加新对象
 *    - date 格式："YYYY-MM-DD"
 *    - link 可以是外部链接或设置为 "#"
 * 
 * 6. 更新社交媒体：
 *    - 在 socialData 数组中修改或添加新对象
 *    - icon 使用 Font Awesome 图标类名
 *    - url 填写您的实际社交媒体链接
 * 
 * 7. 替换图片：
 *    - 将新图片放在 assets/images/ 文件夹中
 *    - 支持的格式：jpg, png, gif, svg
 *    - 建议图片尺寸：作品图片 800x600px，头像 200x200px
 * 
 * 注意事项：
 * - 修改数据后保存文件，刷新网页即可看到更新
 * - 如果图片不显示，请检查文件路径是否正确
 * - 链接地址请确保有效，无效链接可以设置为 "#"
 * - 所有文本内容支持中英文混合
 */
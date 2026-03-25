// ========== 默认数据 ==========
const defaultData = {
    personal: {
        name: '张三',
        title: '高级软件工程师',
        email: 'zhangsan@email.com',
        phone: '+86 138 0000 0000',
        location: '北京',
        linkedin: 'https://linkedin.com/in/zhangsan',
        github: 'https://github.com/zhangsan',
        wechat: '',
        description: '5年+全栈开发经验，专注于Web应用和移动应用开发'
    },
    skills: [
        { name: 'JavaScript', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'React/Vue', level: 88 },
        { name: 'Node.js', level: 80 },
        { name: '数据库设计', level: 75 }
    ],
    experience: [
        {
            id: 1,
            title: '高级软件工程师',
            company: '腾讯科技有限公司',
            period: '2021-至今',
            description: '负责核心产品的前后端开发，带领团队完成多个重要项目。优化系统性能，提升用户体验。'
        },
        {
            id: 2,
            title: '软件工程师',
            company: '阿里巴巴集团',
            period: '2019-2021',
            description: '参与电商平台开发，负责用户模块和订单系统的设计与实现。'
        }
    ],
    education: [
        {
            id: 1,
            degree: '计算机科学学士',
            school: '清华大学',
            period: '2015-2019'
        }
    ],
    projects: [
        {
            id: 1,
            title: '企业级CRM系统',
            tags: ['React', 'Node.js', 'MongoDB'],
            description: '为大型企业开发的客户关系管理系统，支持多租户架构，处理百万级数据。'
        },
        {
            id: 2,
            title: '智能数据分析平台',
            tags: ['Python', 'TensorFlow', 'Vue'],
            description: '基于机器学习的数据分析平台，提供实时数据可视化和预测分析功能。'
        }
    ],
    avatar: ''
};

// ========== 工具函数 ==========
function getCurrentData() {
    try {
        const stored = localStorage.getItem('resumeData');
        return stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(defaultData));
    } catch (e) {
        console.error('读取数据失败:', e);
        return JSON.parse(JSON.stringify(defaultData));
    }
}

function saveData(data) {
    try {
        localStorage.setItem('resumeData', JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('保存数据失败:', e);
        return false;
    }
}

// ========== 初始化 ==========
function initializeData() {
    const data = getCurrentData();
    if (!localStorage.getItem('resumeData')) {
        saveData(data);
    }
}

// ========== 更新显示 ==========
function updateDisplay() {
    const data = getCurrentData();

    // 更新个人信息
    updatePersonalInfo(data.personal);

    // 更新技能
    updateSkills(data.skills);

    // 更新工作经历
    updateExperience(data.experience);

    // 更新教育背景
    updateEducation(data.education);

    // 更新项目
    updateProjects(data.projects);

    // 更新头像
    updateAvatar(data.avatar);
}

function updatePersonalInfo(personal) {
    const elements = {
        'display-name': personal.name,
        'display-title': personal.title,
        'display-description': personal.description
    };

    for (const [id, value] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    // 更新联系信息
    const contactElements = {
        'contact-email-display': personal.email,
        'contact-phone-display': personal.phone,
        'contact-location-display': personal.location
    };

    for (const [id, value] of Object.entries(contactElements)) {
        const element = document.getElementById(id);
        if (element) {
            const span = element.querySelector('span');
            if (span) {
                span.textContent = value;
            }
        }
    }

    // LinkedIn链接
    const linkedinElement = document.getElementById('contact-linkedin-display');
    if (linkedinElement && personal.linkedin) {
        const span = linkedinElement.querySelector('span');
        if (span) {
            span.textContent = 'LinkedIn';
            linkedinElement.style.cursor = 'pointer';
            linkedinElement.onclick = () => window.open(personal.linkedin, '_blank');
        }
    }
}

function updateSkills(skills) {
    const container = document.getElementById('display-skills');
    if (!container) return;

    container.innerHTML = skills.map(skill => `
        <div class="skill-item">
            <div class="skill-info">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-level">${skill.level}%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="width: ${skill.level}%"></div>
            </div>
        </div>
    `).join('');
}

function updateExperience(experience) {
    const container = document.getElementById('display-experience');
    if (!container) return;

    container.innerHTML = experience.map(exp => `
        <div class="experience-item">
            <div class="experience-header">
                <div>
                    <div class="experience-title">${exp.title}</div>
                    <div class="experience-company">${exp.company}</div>
                </div>
                <div class="experience-period">${exp.period}</div>
            </div>
            <div class="experience-description">${exp.description}</div>
        </div>
    `).join('');
}

function updateEducation(education) {
    const container = document.getElementById('display-education');
    if (!container) return;

    container.innerHTML = education.map(edu => `
        <div class="education-item">
            <div class="education-degree">${edu.degree}</div>
            <div class="education-school">${edu.school}</div>
            <div class="education-period">${edu.period}</div>
        </div>
    `).join('');
}

function updateProjects(projects) {
    const container = document.getElementById('display-projects');
    if (!container) return;

    container.innerHTML = projects.map(project => `
        <div class="project-item">
            <div class="project-title">${project.title}</div>
            <div class="project-tags">
                ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
            <div class="project-description">${project.description}</div>
        </div>
    `).join('');
}

function updateAvatar(avatar) {
    const avatarElement = document.getElementById('display-avatar');
    if (!avatarElement) return;

    if (avatar) {
        avatarElement.style.backgroundImage = `url(${avatar})`;
        avatarElement.style.backgroundSize = 'cover';
        avatarElement.innerHTML = '';
    } else {
        avatarElement.style.backgroundImage = '';
        avatarElement.style.backgroundSize = '';
        avatarElement.innerHTML = '<i class="fas fa-user"></i>';
    }
}

// ========== PDF导出 ==========
function exportPDF() {
    window.print();
}

// ========== 数据同步监听 ==========
function setupDataSyncListener() {
    // 监听localStorage变化
    window.addEventListener('storage', function(e) {
        if (e.key === 'resumeData' || e.key === 'resumeUpdated') {
            updateDisplay();
            console.log('检测到数据更新，已刷新显示');
        }
    });

    // 定期检查更新（file://协议下需要）
    setInterval(() => {
        const lastUpdate = localStorage.getItem('resumeUpdated');
        const lastChecked = localStorage.getItem('lastChecked');

        if (lastUpdate && (!lastChecked || parseInt(lastUpdate) > parseInt(lastChecked))) {
            updateDisplay();
            localStorage.setItem('lastChecked', Date.now().toString());
            console.log('检测到后台更新，已刷新显示');
        }
    }, 2000);
}

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('简历网站初始化中...');

    initializeData();
    updateDisplay();
    setupDataSyncListener();

    console.log('简历网站初始化完成');

    // 标记页面已加载
    localStorage.setItem('lastChecked', Date.now().toString());
});

// ========== 暴露全局函数 ==========
window.updateDisplay = updateDisplay;
window.exportPDF = exportPDF;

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
        { id: 1, name: 'JavaScript', level: 90 },
        { id: 2, name: 'Python', level: 85 },
        { id: 3, name: 'React/Vue', level: 88 },
        { id: 4, name: 'Node.js', level: 80 },
        { id: 5, name: '数据库设计', level: 75 }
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

// ========== 全局变量 ==========
let autoSaveEnabled = true;
let autoSaveTimer = null;

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('后台管理系统初始化...');
    initializeAdmin();
    setupEventListeners();
    loadData();
    startAutoSave();
    console.log('后台管理系统初始化完成');
});

// ========== 初始化函数 ==========
function initializeAdmin() {
    setupNavigation();
    setupAvatarUpload();
}

// ========== 设置导航 ==========
function setupNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');

    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // 更新菜单项激活状态
            menuItems.forEach(menu => menu.classList.remove('active'));
            this.classList.add('active');

            // 显示对应的内容区
            const sectionId = this.getAttribute('data-section') + '-section';
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === sectionId) {
                    section.classList.add('active');
                }
            });
        });
    });
}

// ========== 设置事件监听 ==========
function setupEventListeners() {
    // 自动保存开关
    const autoSaveCheckbox = document.getElementById('auto-save');
    if (autoSaveCheckbox) {
        autoSaveCheckbox.addEventListener('change', function() {
            autoSaveEnabled = this.checked;
            if (autoSaveEnabled) {
                showNotification('自动保存已开启', 'success');
            } else {
                clearTimeout(autoSaveTimer);
                showNotification('自动保存已关闭', 'warning');
            }
        });
    }

    // 表单输入监听（触发自动保存）
    const formInputs = document.querySelectorAll('.form-input, .form-textarea, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (autoSaveEnabled) {
                debounceSave();
            }
        });
    });
}

// ========== 防抖保存 ==========
function debounceSave() {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
        saveAll(false);
    }, 2000);
}

// ========== 加载数据 ==========
function loadData() {
    try {
        const stored = localStorage.getItem('resumeData');
        const data = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(defaultData));

        // 加载个人信息
        loadPersonalInfo(data.personal);

        // 加载技能
        loadSkills(data.skills);

        // 加载工作经历
        loadExperience(data.experience);

        // 加载教育背景
        loadEducation(data.education);

        // 加载项目
        loadProjects(data.projects);

        // 加载头像
        loadAvatar(data.avatar);

        return data;
    } catch (e) {
        console.error('加载数据失败:', e);
        return JSON.parse(JSON.stringify(defaultData));
    }
}

function loadPersonalInfo(personal) {
    const fields = {
        'personal-name': personal.name,
        'personal-title': personal.title,
        'personal-email': personal.email,
        'personal-phone': personal.phone,
        'personal-location': personal.location,
        'personal-linkedin': personal.linkedin,
        'personal-github': personal.github,
        'personal-wechat': personal.wechat,
        'personal-description': personal.description
    };

    for (const [id, value] of Object.entries(fields)) {
        const element = document.getElementById(id);
        if (element) {
            element.value = value || '';
        }
    }
}

function loadSkills(skills) {
    const container = document.getElementById('skills-list');
    if (!container) return;

    container.innerHTML = skills.map(skill => createSkillHTML(skill)).join('');
}

function loadExperience(experience) {
    const container = document.getElementById('experience-list');
    if (!container) return;

    container.innerHTML = experience.map(exp => createExperienceHTML(exp)).join('');
}

function loadEducation(education) {
    const container = document.getElementById('education-list');
    if (!container) return;

    container.innerHTML = education.map(edu => createEducationHTML(edu)).join('');
}

function loadProjects(projects) {
    const container = document.getElementById('projects-list');
    if (!container) return;

    container.innerHTML = projects.map(project => createProjectHTML(project)).join('');
}

function loadAvatar(avatar) {
    const preview = document.getElementById('admin-avatar-preview');
    if (!preview) return;

    if (avatar) {
        preview.style.backgroundImage = `url(${avatar})`;
        preview.style.backgroundSize = 'cover';
        preview.innerHTML = '';
    } else {
        preview.style.backgroundImage = '';
        preview.style.backgroundSize = '';
        preview.innerHTML = '<i class="fas fa-user"></i>';
    }
}

// ========== HTML生成函数 ==========
function createSkillHTML(skill) {
    return `
        <div class="list-item" data-id="${skill.id}">
            <div class="list-item-header">
                <div class="list-item-title">技能</div>
                <div class="list-item-actions">
                    <button class="btn-icon move-up" onclick="moveSkill(${skill.id}, -1)" title="上移">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn-icon move-down" onclick="moveSkill(${skill.id}, 1)" title="下移">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteSkill(${skill.id})" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="form-group">
                <label>技能名称</label>
                <input type="text" class="form-input skill-name" value="${skill.name}" placeholder="例如：JavaScript">
            </div>
            <div class="form-group">
                <label>熟练度</label>
                <div class="skill-slider-container">
                    <input type="range" class="skill-level" min="0" max="100" value="${skill.level}">
                    <span class="skill-value">${skill.level}%</span>
                </div>
            </div>
        </div>
    `;
}

function createExperienceHTML(exp) {
    return `
        <div class="list-item" data-id="${exp.id}">
            <div class="list-item-header">
                <div class="list-item-title">工作经历</div>
                <div class="list-item-actions">
                    <button class="btn-icon move-up" onclick="moveExperience(${exp.id}, -1)" title="上移">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn-icon move-down" onclick="moveExperience(${exp.id}, 1)" title="下移">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteExperience(${exp.id})" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>职位 *</label>
                    <input type="text" class="form-input exp-title" value="${exp.title}" placeholder="例如：高级软件工程师">
                </div>
                <div class="form-group">
                    <label>公司 *</label>
                    <input type="text" class="form-input exp-company" value="${exp.company}" placeholder="例如：腾讯科技有限公司">
                </div>
            </div>
            <div class="form-group">
                <label>时间</label>
                <input type="text" class="form-input exp-period" value="${exp.period}" placeholder="例如：2021-至今">
            </div>
            <div class="form-group">
                <label>工作描述</label>
                <textarea class="form-textarea exp-description" rows="4" placeholder="描述您的主要职责和成就...">${exp.description}</textarea>
            </div>
        </div>
    `;
}

function createEducationHTML(edu) {
    return `
        <div class="list-item" data-id="${edu.id}">
            <div class="list-item-header">
                <div class="list-item-title">教育背景</div>
                <div class="list-item-actions">
                    <button class="btn-icon move-up" onclick="moveEducation(${edu.id}, -1)" title="上移">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn-icon move-down" onclick="moveEducation(${edu.id}, 1)" title="下移">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteEducation(${edu.id})" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="form-group">
                <label>学位</label>
                <input type="text" class="form-input edu-degree" value="${edu.degree}" placeholder="例如：计算机科学学士">
            </div>
            <div class="form-group">
                <label>学校</label>
                <input type="text" class="form-input edu-school" value="${edu.school}" placeholder="例如：清华大学">
            </div>
            <div class="form-group">
                <label>时间</label>
                <input type="text" class="form-input edu-period" value="${edu.period}" placeholder="例如：2015-2019">
            </div>
        </div>
    `;
}

function createProjectHTML(project) {
    return `
        <div class="list-item" data-id="${project.id}">
            <div class="list-item-header">
                <div class="list-item-title">项目</div>
                <div class="list-item-actions">
                    <button class="btn-icon move-up" onclick="moveProject(${project.id}, -1)" title="上移">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <button class="btn-icon move-down" onclick="moveProject(${project.id}, 1)" title="下移">
                        <i class="fas fa-arrow-down"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteProject(${project.id})" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="form-group">
                <label>项目名称</label>
                <input type="text" class="form-input project-title" value="${project.title}" placeholder="例如：企业级CRM系统">
            </div>
            <div class="form-group">
                <label>技术标签（用逗号分隔）</label>
                <input type="text" class="form-input project-tags" value="${project.tags.join(', ')}" placeholder="例如：React, Node.js, MongoDB">
            </div>
            <div class="form-group">
                <label>项目描述</label>
                <textarea class="form-textarea project-description" rows="4" placeholder="描述项目的功能、技术亮点...">${project.description}</textarea>
            </div>
        </div>
    `;
}

// ========== 添加函数 ==========
function addSkill() {
    const container = document.getElementById('skills-list');
    const newId = Date.now();
    const newSkill = { id: newId, name: '', level: 50 };

    container.insertAdjacentHTML('beforeend', createSkillHTML(newSkill));
    showNotification('已添加新技能', 'success');
}

function addExperience() {
    const container = document.getElementById('experience-list');
    const newId = Date.now();
    const newExp = { id: newId, title: '', company: '', period: '', description: '' };

    container.insertAdjacentHTML('beforeend', createExperienceHTML(newExp));
    showNotification('已添加新工作经历', 'success');
}

function addEducation() {
    const container = document.getElementById('education-list');
    const newId = Date.now();
    const newEdu = { id: newId, degree: '', school: '', period: '' };

    container.insertAdjacentHTML('beforeend', createEducationHTML(newEdu));
    showNotification('已添加新教育背景', 'success');
}

function addProject() {
    const container = document.getElementById('projects-list');
    const newId = Date.now();
    const newProject = { id: newId, title: '', tags: [], description: '' };

    container.insertAdjacentHTML('beforeend', createProjectHTML(newProject));
    showNotification('已添加新项目', 'success');
}

// ========== 删除函数 ==========
function deleteSkill(id) {
    if (confirm('确定要删除这个技能吗？')) {
        const item = document.querySelector(`[data-id="${id}"]`);
        if (item) {
            item.remove();
            showNotification('技能已删除', 'success');
        }
    }
}

function deleteExperience(id) {
    if (confirm('确定要删除这个工作经历吗？')) {
        const item = document.querySelector(`[data-id="${id}"]`);
        if (item) {
            item.remove();
            showNotification('工作经历已删除', 'success');
        }
    }
}

function deleteEducation(id) {
    if (confirm('确定要删除这个教育背景吗？')) {
        const item = document.querySelector(`[data-id="${id}"]`);
        if (item) {
            item.remove();
            showNotification('教育背景已删除', 'success');
        }
    }
}

function deleteProject(id) {
    if (confirm('确定要删除这个项目吗？')) {
        const item = document.querySelector(`[data-id="${id}"]`);
        if (item) {
            item.remove();
            showNotification('项目已删除', 'success');
        }
    }
}

// ========== 移动函数 ==========
function moveSkill(id, direction) {
    moveListItem('skills-list', id, direction);
}

function moveExperience(id, direction) {
    moveListItem('experience-list', id, direction);
}

function moveEducation(id, direction) {
    moveListItem('education-list', id, direction);
}

function moveProject(id, direction) {
    moveListItem('projects-list', id, direction);
}

function moveListItem(containerId, id, direction) {
    const container = document.getElementById(containerId);
    const items = container.querySelectorAll('.list-item');
    const item = document.querySelector(`[data-id="${id}"]`);

    if (!item) return;

    const currentIndex = Array.from(items).indexOf(item);
    const newIndex = currentIndex + direction;

    if (newIndex < 0 || newIndex >= items.length) return;

    if (direction > 0) {
        item.parentNode.insertBefore(item.nextSibling, item);
    } else {
        item.parentNode.insertBefore(item, item.previousSibling);
    }
}

// ========== 保存所有数据 ==========
function saveAll(showNotification = true) {
    try {
        const data = {
            personal: getPersonalData(),
            skills: getSkillsData(),
            experience: getExperienceData(),
            education: getEducationData(),
            projects: getProjectsData(),
            avatar: getAvatarData()
        };

        localStorage.setItem('resumeData', JSON.stringify(data));
        localStorage.setItem('resumeUpdated', Date.now().toString());

        if (showNotification) {
            showNotification('所有更改已保存！', 'success');
        }

        console.log('数据已保存');
        return true;
    } catch (e) {
        console.error('保存数据失败:', e);
        showNotification('保存失败，请重试', 'error');
        return false;
    }
}

function getPersonalData() {
    return {
        name: document.getElementById('personal-name').value,
        title: document.getElementById('personal-title').value,
        email: document.getElementById('personal-email').value,
        phone: document.getElementById('personal-phone').value,
        location: document.getElementById('personal-location').value,
        linkedin: document.getElementById('personal-linkedin').value,
        github: document.getElementById('personal-github').value,
        wechat: document.getElementById('personal-wechat').value,
        description: document.getElementById('personal-description').value
    };
}

function getSkillsData() {
    const items = document.querySelectorAll('#skills-list .list-item');
    return Array.from(items).map(item => ({
        id: parseInt(item.getAttribute('data-id')),
        name: item.querySelector('.skill-name').value,
        level: parseInt(item.querySelector('.skill-level').value)
    }));
}

function getExperienceData() {
    const items = document.querySelectorAll('#experience-list .list-item');
    return Array.from(items).map(item => ({
        id: parseInt(item.getAttribute('data-id')),
        title: item.querySelector('.exp-title').value,
        company: item.querySelector('.exp-company').value,
        period: item.querySelector('.exp-period').value,
        description: item.querySelector('.exp-description').value
    }));
}

function getEducationData() {
    const items = document.querySelectorAll('#education-list .list-item');
    return Array.from(items).map(item => ({
        id: parseInt(item.getAttribute('data-id')),
        degree: item.querySelector('.edu-degree').value,
        school: item.querySelector('.edu-school').value,
        period: item.querySelector('.edu-period').value
    }));
}

function getProjectsData() {
    const items = document.querySelectorAll('#projects-list .list-item');
    return Array.from(items).map(item => ({
        id: parseInt(item.getAttribute('data-id')),
        title: item.querySelector('.project-title').value,
        tags: item.querySelector('.project-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag),
        description: item.querySelector('.project-description').value
    }));
}

function getAvatarData() {
    const preview = document.getElementById('admin-avatar-preview');
    const style = preview.style.backgroundImage;
    if (style) {
        const match = style.match(/url\(['"]?([^'"]+)['"]?\)/);
        return match ? match[1] : '';
    }
    return '';
}

// ========== 头像上传 ==========
function setupAvatarUpload() {
    const input = document.getElementById('avatar-input');
    if (!input) return;

    input.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            showNotification('请选择图片文件', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            const preview = document.getElementById('admin-avatar-preview');
            preview.style.backgroundImage = `url(${event.target.result})`;
            preview.style.backgroundSize = 'cover';
            preview.innerHTML = '';

            if (autoSaveEnabled) {
                saveAll();
            }

            showNotification('头像已上传', 'success');
        };
        reader.readAsDataURL(file);
    });
}

function removeAvatar() {
    if (confirm('确定要移除头像吗？')) {
        const preview = document.getElementById('admin-avatar-preview');
        preview.style.backgroundImage = '';
        preview.style.backgroundSize = '';
        preview.innerHTML = '<i class="fas fa-user"></i>';

        if (autoSaveEnabled) {
            saveAll();
        }

        showNotification('头像已移除', 'success');
    }
}

// ========== 重置数据 ==========
function resetData() {
    if (confirm('确定要重置所有数据吗？此操作不可恢复！')) {
        localStorage.removeItem('resumeData');
        loadData();
        showNotification('数据已重置', 'success');
    }
}

// ========== 导出数据 ==========
function exportData() {
    try {
        const data = loadData();
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

        const exportFileDefaultName = 'resume-data.json';

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();

        showNotification('数据已导出', 'success');
    } catch (e) {
        console.error('导出数据失败:', e);
        showNotification('导出失败，请重试', 'error');
    }
}

// ========== 导入数据 ==========
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const data = JSON.parse(event.target.result);
            localStorage.setItem('resumeData', JSON.stringify(data));
            loadData();
            showNotification('数据已导入', 'success');
        } catch (e) {
            console.error('导入数据失败:', e);
            showNotification('导入失败，请检查文件格式', 'error');
        }
    };
    reader.readAsText(file);
}

// ========== 预览简历 ==========
function previewResume() {
    saveAll(false);
    window.open('index.html', '_blank');
}

// ========== 通知提示 ==========
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.className = 'notification ' + type + ' show';

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ========== 自动保存 ==========
function startAutoSave() {
    // 自动保存已在 setupEventListeners 中设置
}

// ========== 暴露全局函数 ==========
window.saveAll = saveAll;
window.addSkill = addSkill;
window.addExperience = addExperience;
window.addEducation = addEducation;
window.addProject = addProject;
window.deleteSkill = deleteSkill;
window.deleteExperience = deleteExperience;
window.deleteEducation = deleteEducation;
window.deleteProject = deleteProject;
window.moveSkill = moveSkill;
window.moveExperience = moveExperience;
window.moveEducation = moveEducation;
window.moveProject = moveProject;
window.removeAvatar = removeAvatar;
window.resetData = resetData;
window.exportData = exportData;
window.importData = importData;
window.previewResume = previewResume;

// ========== 技能滑块实时更新 ==========
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('skill-level')) {
        const value = e.target.value;
        const valueDisplay = e.target.parentElement.querySelector('.skill-value');
        if (valueDisplay) {
            valueDisplay.textContent = value + '%';
        }
    }
});

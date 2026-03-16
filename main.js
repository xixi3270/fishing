/**
 * 钓鱼活动平台 - 主要JavaScript功能
 */

document.addEventListener('DOMContentLoaded', function() {
  // 初始化所有功能
  initMobileNav();
  initScrollEffects();
  initCommentSystem();
  initEventRegistration();
  initLoginForm();
  initGearFilters();
});

/**
 * 移动端导航菜单
 */
function initMobileNav() {
  const nav = document.querySelector('.nav-links');
  
  // 检查是否已有移动菜单按钮
  if (!document.querySelector('.mobile-menu-btn')) {
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '☰';
    menuBtn.style.cssText = `
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: var(--primary-color);
    `;
    
    // 在移动端显示
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 768px) {
        .mobile-menu-btn {
          display: block !important;
        }
        .nav-links {
          display: none;
          position: absolute;
          top: 70px;
          left: 0;
          right: 0;
          background: white;
          flex-direction: column;
          padding: 20px;
          box-shadow: var(--shadow);
        }
        .nav-links.active {
          display: flex;
        }
      }
    `;
    document.head.appendChild(style);
    
    document.querySelector('.navbar .container').appendChild(menuBtn);
    
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
}

/**
 * 滚动效果
 */
function initScrollEffects() {
  // 导航栏滚动效果
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'var(--shadow)';
    }
    
    lastScroll = currentScroll;
  });
  
  // 元素进入视口时的动画
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  // 检查浏览器是否支持 IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    // 不支持则直接显示所有元素
    document.querySelectorAll('.card, .feature-item, .event-item').forEach(el => {
      el.style.opacity = '1';
    });
    return;
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        entry.target.style.opacity = '1';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.card, .feature-item, .event-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.3s ease-out';
    observer.observe(el);
  });
  
  // 如果3秒后还有元素没显示，强制显示（保险机制）
  setTimeout(() => {
    document.querySelectorAll('.card, .feature-item, .event-item').forEach(el => {
      if (el.style.opacity === '0') {
        el.style.opacity = '1';
      }
    });
  }, 3000);
}

/**
 * 评论系统
 */
function initCommentSystem() {
  const commentForm = document.querySelector('.comment-form form');
  const commentList = document.querySelector('.comment-list');
  
  if (!commentForm || !commentList) return;
  
  // 模拟评论数据 - 墨尔本钓友真实风格
  const comments = [
    {
      author: 'David Chen',
      avatar: 'DC',
      time: '2小时前',
      content: '上周六去了Port Phillip Bay钓Snapper，用了攻略里的paternoster rig，钓了3条，最大的一条快2kg！感谢分享 🎣'
    },
    {
      author: 'Jenny Wang',
      avatar: 'JW',
      time: '5小时前',
      content: '有人知道现在St Kilda Pier的Squid还多吗？上周去扑了个空，是不是时间不对？求指点'
    },
    {
      author: 'Michael Liu',
      avatar: 'ML',
      time: '1天前',
      content: '刚申请了fishing licence，年度$37.2挺划算的。提醒大家记得同时买Trout permit如果去Yarra River，上次被罚了$200教训惨痛 😭'
    },
    {
      author: 'Sam Zhang',
      avatar: 'SZ',
      time: '2天前',
      content: 'Western Port的Gummy Shark确实多，上周在Phillip Island附近钓了一条8kg的！用的新鲜salmon fillet做饵，效果杠杠的 👍'
    },
    {
      author: 'Emma Li',
      avatar: 'EL',
      time: '3天前',
      content: '新手求问：想去Albert Park带孩子钓鱼，需要准备什么装备？有适合7岁孩子的鱼竿推荐吗？'
    }
  ];
  
  // 渲染评论
  function renderComments() {
    commentList.innerHTML = comments.map(comment => `
      <div class="comment-item">
        <div class="comment-avatar">${comment.avatar}</div>
        <div class="comment-content">
          <div class="comment-header">
            <span class="comment-author">${comment.author}</span>
            <span class="comment-time">${comment.time}</span>
          </div>
          <p class="comment-text">${comment.content}</p>
        </div>
      </div>
    `).join('');
  }
  
  renderComments();
  
  // 提交新评论
  commentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const textarea = this.querySelector('textarea');
    const content = textarea.value.trim();
    
    if (!content) {
      showToast('请输入评论内容', 'error');
      return;
    }
    
    // 添加新评论
    comments.unshift({
      author: '我',
      avatar: '我',
      time: '刚刚',
      content: content
    });
    
    renderComments();
    textarea.value = '';
    showToast('评论发布成功！', 'success');
  });
}

/**
 * 活动报名
 */
function initEventRegistration() {
  document.querySelectorAll('.btn-register').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      
      const eventItem = this.closest('.event-item');
      const eventTitle = eventItem?.querySelector('h3')?.textContent || '活动';
      
      // 检查是否已登录（模拟）
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      
      if (!isLoggedIn) {
        if (confirm('请先登录后再报名。是否前往登录页面？')) {
          window.location.href = 'login.html';
        }
        return;
      }
      
      // 模拟报名
      if (this.textContent === '立即报名') {
        this.textContent = '已报名';
        this.classList.remove('btn-primary');
        this.classList.add('btn-outline');
        showToast(`成功报名：${eventTitle}`, 'success');
        
        // 保存报名状态
        const registeredEvents = JSON.parse(localStorage.getItem('registeredEvents') || '[]');
        registeredEvents.push(eventTitle);
        localStorage.setItem('registeredEvents', JSON.stringify(registeredEvents));
      } else {
        this.textContent = '立即报名';
        this.classList.remove('btn-outline');
        this.classList.add('btn-primary');
        showToast('已取消报名', 'info');
      }
    });
  });
  
  // 恢复报名状态
  const registeredEvents = JSON.parse(localStorage.getItem('registeredEvents') || '[]');
  document.querySelectorAll('.event-item').forEach(item => {
    const title = item.querySelector('h3')?.textContent;
    const btn = item.querySelector('.btn-register');
    if (title && registeredEvents.includes(title) && btn) {
      btn.textContent = '已报名';
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-outline');
    }
  });
}

/**
 * 登录表单
 */
function initLoginForm() {
  const loginForm = document.querySelector('#loginForm');
  const registerForm = document.querySelector('#registerForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const email = this.querySelector('#email').value;
      const password = this.querySelector('#password').value;
      
      // 模拟登录验证
      if (email && password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        showToast('登录成功！', 'success');
        
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1000);
      } else {
        showToast('请填写完整的登录信息', 'error');
      }
    });
  }
  
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const password = this.querySelector('#password').value;
      const confirmPassword = this.querySelector('#confirmPassword').value;
      
      if (password !== confirmPassword) {
        showToast('两次输入的密码不一致', 'error');
        return;
      }
      
      localStorage.setItem('isLoggedIn', 'true');
      showToast('注册成功！', 'success');
      
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    });
  }
  
  // 更新导航栏显示登录状态
  updateNavLoginState();
}

/**
 * 更新导航栏登录状态
 */
function updateNavLoginState() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const navActions = document.querySelector('.nav-actions');
  
  if (navActions && isLoggedIn) {
    const userEmail = localStorage.getItem('userEmail') || '用户';
    navActions.innerHTML = `
      <span style="color: var(--text-medium);">👤 ${userEmail.split('@')[0]}</span>
      <a href="#" class="btn btn-outline btn-small" onclick="logout(); return false;">退出</a>
    `;
  }
}

/**
 * 退出登录
 */
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userEmail');
  showToast('已退出登录', 'info');
  setTimeout(() => {
    window.location.reload();
  }, 500);
}

/**
 * 装备筛选
 */
function initGearFilters() {
  const filterSelects = document.querySelectorAll('.filter-bar select');
  const searchInput = document.querySelector('.filter-bar input[type="search"]');
  const gearCards = document.querySelectorAll('.gear-card');
  
  if (!gearCards.length) return;
  
  function filterGear() {
    const category = document.querySelector('#categoryFilter')?.value || 'all';
    const price = document.querySelector('#priceFilter')?.value || 'all';
    const search = searchInput?.value.toLowerCase() || '';
    
    gearCards.forEach(card => {
      const cardCategory = card.dataset.category;
      const cardPrice = parseInt(card.dataset.price);
      const cardTitle = card.querySelector('h3').textContent.toLowerCase();
      
      let show = true;
      
      if (category !== 'all' && cardCategory !== category) {
        show = false;
      }
      
      if (price !== 'all') {
        if (price === 'low' && cardPrice > 200) show = false;
        if (price === 'mid' && (cardPrice < 200 || cardPrice > 500)) show = false;
        if (price === 'high' && cardPrice < 500) show = false;
      }
      
      if (search && !cardTitle.includes(search)) {
        show = false;
      }
      
      card.style.display = show ? 'block' : 'none';
    });
  }
  
  filterSelects.forEach(select => {
    select.addEventListener('change', filterGear);
  });
  
  if (searchInput) {
    searchInput.addEventListener('input', filterGear);
  }
}

/**
 * 显示提示消息
 */
function showToast(message, type = 'info') {
  // 移除已有toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const colors = {
    success: '#38a169',
    error: '#e53e3e',
    info: '#3182ce'
  };
  
  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ'
  };
  
  toast.style.cssText = `
    position: fixed;
    top: 90px;
    right: 20px;
    background: ${colors[type]};
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: slideIn 0.3s ease-out;
  `;
  
  toast.innerHTML = `
    <span style="font-size: 1.2rem;">${icons[type]}</span>
    <span>${message}</span>
  `;
  
  // 添加动画样式
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * 添加到收藏
 */
function addToFavorites(itemName) {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  
  if (!favorites.includes(itemName)) {
    favorites.push(itemName);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    showToast(`已添加到收藏：${itemName}`, 'success');
  } else {
    showToast('该物品已在收藏夹中', 'info');
  }
}

/**
 * 分享功能
 */
function shareContent(title, text) {
  if (navigator.share) {
    navigator.share({
      title: title,
      text: text,
      url: window.location.href
    }).catch(() => {
      // 用户取消分享
    });
  } else {
    // 复制链接到剪贴板
    navigator.clipboard.writeText(window.location.href).then(() => {
      showToast('链接已复制到剪贴板', 'success');
    });
  }
}

/**
 * 加载更多内容
 */
function loadMore(containerSelector, items) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  
  items.forEach(item => {
    const element = document.createElement('div');
    element.innerHTML = item;
    element.classList.add('fade-in');
    container.appendChild(element);
  });
}

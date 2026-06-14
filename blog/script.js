// script.js
// 文章内容数据
const articles = {
    java: {
        title: "深入理解Java并发编程",
        content: `
            <h2>${this.title}</h2>
            <p>Java并发编程是现代Java开发中的重要主题。随着多核处理器的普及，掌握并发编程技能变得越来越重要。本文将从基础概念到高级技巧，全面介绍Java并发编程的核心内容。</p>

            <h3>线程基础</h3>
            <p>在Java中，线程是程序执行的基本单位。每个Java程序都有至少一个主线程。我们可以通过继承Thread类或实现Runnable接口来创建新的线程。</p>

            <h3>同步机制</h3>
            <p>为了防止多个线程同时访问共享资源导致的数据竞争，Java提供了多种同步机制：</p>
            <ul>
                <li>synchronized关键字：提供互斥访问</li>
                <li>Lock接口及其实现：更灵活的锁机制</li>
                <li>volatile关键字：保证可见性但不保证原子性</li>
            </ul>

            <h3>线程池</h3>
            <p>频繁创建和销毁线程会带来性能开销。Java的Executor框架提供了线程池机制，可以复用线程，提高程序性能。</p>

            <h3>并发集合</h3>
            <p>Java并发包(java.util.concurrent)提供了多种线程安全的集合类，如ConcurrentHashMap、CopyOnWriteArrayList等，这些集合在高并发环境下比传统的同步集合有更好的性能表现。</p>

            <h3>异步编程</h3>
            <p>CompletableFuture类允许我们以声明式的方式处理异步操作，使得复杂的异步逻辑更加清晰易懂。</p>

            <p>掌握Java并发编程需要深入理解内存模型、锁机制、线程生命周期等概念，并通过大量实践来熟悉各种工具的使用场景。随着Java版本的更新，语言层面也引入了更多便捷的并发工具，如Virtual Threads等，使得并发编程变得更加容易。</p>
        `
    },
    python: {
        title: "Python异步编程详解",
        content: `
            <h2>${this.title}</h2>
            <p>Python的异步编程通过asyncio库提供了一种高效的并发处理方式。与传统的多线程相比，异步编程在I/O密集型应用中表现更佳，能显著提升程序性能。</p>

            <h3>协程(Coroutines)</h3>
            <p>协程是异步编程的基础。使用async def定义协程函数，通过await关键字暂停和恢复协程的执行。</p>

            <h3>事件循环</h3>
            <p>事件循环是异步程序的核心。它负责调度协程的执行，处理I/O事件，管理任务队列等。asyncio模块提供了事件循环的实现。</p>

            <h3>异步上下文管理器</h3>
            <p>Python支持异步的with语句，可以使用async with来定义异步上下文管理器，适用于需要异步初始化和清理的场景。</p>

            <h3>异步生成器</h3>
            <p>异步生成器结合了异步编程和生成器的优点，使用async def和yield关键字，适合逐个产生值的异步场景。</p>

            <h3>实际应用场景</h3>
            <p>异步编程特别适用于以下场景：</p>
            <ul>
                <li>网络请求：HTTP客户端、API调用</li>
                <li>数据库操作：查询、插入等I/O操作</li>
                <li>文件操作：读写大文件</li>
                <li>实时通信：WebSocket连接等</li>
            </ul>

            <h3>最佳实践</h3>
            <p>在使用Python异步编程时需要注意：</p>
            <ul>
                <li>避免在异步代码中使用阻塞操作</li>
                <li>合理设置超时时间以避免长时间等待</li>
                <li>使用asyncio.gather()进行并发执行</li>
                <li>考虑错误处理和异常传播</li>
            </ul>

            <p>Python异步编程虽然学习曲线较陡峭，但一旦掌握，能显著提升I/O密集型应用的性能。在现代Web开发、网络爬虫、微服务等领域有着广泛的应用。</p>
        `
    }
};

// 显示完整文章
function showArticle(category) {
    const fullArticleSection = document.getElementById('full-article');
    const articleContentDiv = document.getElementById('article-content');

    // 设置文章内容
    articleContentDiv.innerHTML = articles[category].content;

    // 显示全文章区域并隐藏其他部分
    document.querySelector('.hero-section').classList.add('hidden');
    document.querySelector('.articles-section').classList.add('hidden');
    document.querySelector('.about-section').classList.add('hidden');
    fullArticleSection.classList.remove('hidden');

    // 平滑滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 隐藏完整文章，返回列表
function hideArticle() {
    const fullArticleSection = document.getElementById('full-article');

    // 隐藏全文章区域并显示其他部分
    fullArticleSection.classList.add('hidden');
    document.querySelector('.hero-section').classList.remove('hidden');
    document.querySelector('.articles-section').classList.remove('hidden');
    document.querySelector('.about-section').classList.remove('hidden');

    // 平滑滚动到文章部分
    document.querySelector('.articles-section').scrollIntoView({ behavior: 'smooth' });
}

// 添加导航链接平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // 如果当前在文章详情页，先返回列表
            if (!document.querySelector('.full-article-section').classList.contains('hidden')) {
                hideArticle();
                setTimeout(() => {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }, 300);
            } else {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// 页面加载完成后执行动画
document.addEventListener('DOMContentLoaded', function() {
    // 触发初始动画
    const cards = document.querySelectorAll('.article-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 * index);
    });
});
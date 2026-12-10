const FEED_URL = 'https://www.mrphilgames.com/feed.xml';
const BLOG_URL = 'https://www.mrphilgames.com/blog';
const TAG_FILTER = 'stellar-throne';
const MAX_POSTS = 10;

// Link to the dev blog, opening in a new tab like the post cards' links
const BLOG_LINK = `<a href="${BLOG_URL}" target="_blank" rel="noopener noreferrer">mrphilgames.com/blog</a>`;

// Function to fetch and display posts. The feed sends
// access-control-allow-origin: *, so it is fetched directly.
async function loadPostHavenFeed() {
    const feedContainer = document.getElementById('post-haven-feed');

    try {
        const response = await fetch(FEED_URL);
        if (!response.ok) {
            throw new Error(`Feed answered HTTP ${response.status}`);
        }
        const feedContent = await response.text();

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(feedContent, 'text/xml');
        if (xmlDoc.querySelector('parsererror')) {
            throw new Error('Feed is not well-formed XML');
        }

        // Atom uses 'entry'; fall back to RSS 'item'
        let items = xmlDoc.querySelectorAll('entry');
        if (items.length === 0) {
            items = xmlDoc.querySelectorAll('item');
        }

        // Keep only posts tagged stellar-throne
        const filtered = Array.from(items).filter(item => {
            const categories = item.querySelectorAll('category');
            return Array.from(categories).some(
                cat => (cat.textContent || '').toLowerCase() === TAG_FILTER
            );
        });

        // No tagged post (an empty feed included): point to the dev blog
        if (filtered.length === 0) {
            feedContainer.innerHTML = `
            <div class="empty-state">
                No Stellar Throne posts yet. Read the dev blog at ${BLOG_LINK}
            </div>
        `;
            return;
        }

        // Clear loading message
        feedContainer.innerHTML = '';

        filtered.slice(0, MAX_POSTS).forEach(item => {
            const title = item.querySelector('title')?.textContent || 'Untitled';

            const link = item.querySelector('link')?.getAttribute('href') ||
                      item.querySelector('link')?.textContent || '#';

            const description = item.querySelector('summary')?.textContent ||
                              item.querySelector('content')?.textContent ||
                              item.querySelector('description')?.textContent || '';

            const pubDate = item.querySelector('updated')?.textContent ||
                           item.querySelector('published')?.textContent ||
                           item.querySelector('pubDate')?.textContent || '';

            const postCard = createPostCard(title, link, description, pubDate);
            feedContainer.appendChild(postCard);
        });

    } catch (error) {
        console.error('Error loading feed:', error);
        feedContainer.innerHTML = `
            <div class="error">
                <p>Unable to load posts at this time.</p>
                <p class="error-link">Read the dev blog at ${BLOG_LINK}</p>
            </div>
        `;
    }
}

// Function to create a post card element
function createPostCard(title, link, description, pubDate) {
    const card = document.createElement('div');
    card.className = 'post-card';
    
    // Format date
    const date = pubDate ? new Date(pubDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }) : '';
    
    // Clean and truncate description
    const cleanDescription = stripHtml(description);
    const excerpt = cleanDescription.length > 200 
        ? cleanDescription.substring(0, 200) + '...' 
        : cleanDescription;
    
    card.innerHTML = `
        <h3>${escapeHtml(title)}</h3>
        ${date ? `<div class="post-date">${date}</div>` : ''}
        <div class="post-excerpt">${escapeHtml(excerpt)}</div>
        <a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" class="read-more">
            Read more →
        </a>
    `;
    
    return card;
}

// Helper function to strip HTML tags
function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

// Helper function to escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Load feed when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadPostHavenFeed();
});
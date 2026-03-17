const FEED_URL = 'https://mrphilgames.com/feed.xml';
const TAG_FILTER = 'stellar-throne';

// Function to fetch and display posts
async function loadPostHavenFeed() {
    const feedContainer = document.getElementById('post-haven-feed');
    
    try {
        // Try multiple CORS proxies as fallback
        const corsProxies = [
            url => `https://corsproxy.io/?${encodeURIComponent(url)}`,
            url => `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
            url => `https://cors-anywhere.herokuapp.com/${url}`
        ];
        
        let response;
        let data;
        let feedContent;
        
        // Try each proxy until one works
        for (const proxyFunc of corsProxies) {
            try {
                const proxyUrl = proxyFunc(FEED_URL);
                console.log('Trying proxy:', proxyUrl);
                response = await fetch(proxyUrl);
                
                if (response.ok) {
                    const contentType = response.headers.get('content-type');
                    if (contentType && contentType.includes('application/json')) {
                        const responseData = await response.json();
                        // Handle different proxy response formats
                        feedContent = responseData.contents || responseData;
                    } else {
                        // If response is XML/text, use it directly
                        feedContent = await response.text();
                    }
                    
                    // Verify we got valid XML
                    if (feedContent && (feedContent.includes('<entry') || feedContent.includes('<item'))) {
                        break;
                    }
                }
            } catch (err) {
                console.log('Proxy failed:', err);
                continue;
            }
        }
        
        if (!feedContent) {
            throw new Error('All CORS proxies failed');
        }
        
        // Parse the Atom feed
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(feedContent, 'text/xml');
        
        // Get all entries from the feed (Atom uses 'entry' instead of 'item')
        let items = xmlDoc.querySelectorAll('entry');
        
        // Fallback to RSS if no Atom entries found
        if (items.length === 0) {
            items = xmlDoc.querySelectorAll('item');
        }
        
        if (items.length === 0) {
            feedContainer.innerHTML = '<div class="error">No posts found in the feed.</div>';
            return;
        }
        
        // Clear loading message
        feedContainer.innerHTML = '';
        
        // Filter to posts tagged with stellar-throne, then show up to 10
        const filtered = Array.from(items).filter(item => {
            const categories = item.querySelectorAll('category');
            return Array.from(categories).some(
                cat => (cat.textContent || '').toLowerCase() === TAG_FILTER
            );
        });

        // Process each matching post
        filtered.slice(0, 10).forEach(item => {
            const title = item.querySelector('title')?.textContent || 'Untitled';

            let link = item.querySelector('link')?.getAttribute('href') ||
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

// Alternative method using native fetch without CORS proxy
// This will only work if the feed supports CORS
async function loadPostHavenFeedDirect() {
    const feedContainer = document.getElementById('post-haven-feed');
    
    try {
        const response = await fetch(FEED_URL);
        const text = await response.text();
        
        // Parse the feed
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(text, 'text/xml');
        
        // Get all entries from the feed (Atom uses 'entry' instead of 'item')
        let items = xmlDoc.querySelectorAll('entry');
        
        // Fallback to RSS if no Atom entries found
        if (items.length === 0) {
            items = xmlDoc.querySelectorAll('item');
        }
        
        if (items.length === 0) {
            throw new Error('No posts found in feed');
        }
        
        // Clear loading message
        feedContainer.innerHTML = '';
        
        // Filter to posts tagged with stellar-throne, then show up to 10
        const filtered = Array.from(items).filter(item => {
            const categories = item.querySelectorAll('category');
            return Array.from(categories).some(
                cat => (cat.textContent || '').toLowerCase() === TAG_FILTER
            );
        });

        filtered.slice(0, 10).forEach(item => {
            const title = item.querySelector('title')?.textContent || 'Untitled';
            let link = item.querySelector('link')?.getAttribute('href') ||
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
        console.error('Direct feed fetch failed, trying with proxy...', error);
        // Fall back to proxy method
        loadPostHavenFeed();
    }
}

// Load feed when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Skip direct fetch and use proxy immediately since most feeds block CORS
    loadPostHavenFeed();
});
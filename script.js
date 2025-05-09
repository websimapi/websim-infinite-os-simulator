// Main OS functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the OS
    const OS = {
        windows: [],
        apps: {
            'file-explorer': {
                title: 'File Explorer',
                icon: 'file_explorer.png',
                width: 800,
                height: 600,
                init: initFileExplorer
            },
            'paint': {
                title: 'Paint',
                icon: 'paint.png',
                width: 850,
                height: 700,
                init: initPaint
            },
            'browser': {
                title: 'Internet Explorer',
                icon: 'browser.png',
                width: 900,
                height: 700,
                init: initBrowser
            },
            'vm': {
                title: 'Virtual Machine',
                icon: 'vm.png',
                width: 1000,
                height: 800,
                init: initVM
            },
            'recycle-bin': {
                title: 'Recycle Bin',
                icon: 'recycle_bin.png',
                width: 700,
                height: 500,
                init: initRecycleBin
            }
        },
        fileSystem: {
            '/desktop': {},
            '/documents': {},
            '/pictures': {}
        },
        recycleBin: [],
        activeWindow: null,
        zIndex: 100,
        // OS templates for generation
        templates: {
            windows: {
                html: `<div id="desktop">
    <!-- Desktop icons go here -->
    <div class="desktop-icon" data-app="file-explorer">
        <img src="file-icon.png" alt="Files">
        <span>Files</span>
    </div>
    <div class="desktop-icon" data-app="browser">
        <img src="browser-icon.png" alt="Browser">
        <span>Browser</span>
    </div>
</div>
<div id="taskbar">
    <div id="start-button">Start</div>
    <div id="taskbar-apps"></div>
    <div id="clock">12:00</div>
</div>
<div id="start-menu" class="hidden">
    <div class="start-menu-item" data-app="file-explorer">File Explorer</div>
    <div class="start-menu-item" data-app="browser">Browser</div>
    <div class="separator"></div>
    <div class="start-menu-item" id="shutdown">Shutdown</div>
</div>`,
                css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

:root {
    --taskbar-height: 40px;
    --window-titlebar-height: 30px;
    --desktop-bg: #007acc;
    --window-bg: #f0f0f0;
    --window-border: #ababab;
    --window-titlebar: #0078d7;
    --window-titlebar-text: white;
    --icon-size: 64px;
}

body {
    overflow: hidden;
    background-color: var(--desktop-bg);
}

#desktop {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: var(--taskbar-height);
    overflow: hidden;
    padding: 10px;
}

.desktop-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 80px;
    margin-bottom: 10px;
    cursor: pointer;
    padding: 5px;
    border-radius: 5px;
    color: white;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.7);
}

#taskbar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: var(--taskbar-height);
    background-color: #202020;
    display: flex;
    align-items: center;
    padding: 0 10px;
    box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.2);
    z-index: 1000;
}

#start-button {
    background-color: #107c10;
    color: white;
    padding: 5px 15px;
    border-radius: 3px;
    cursor: pointer;
    font-weight: bold;
}

#clock {
    color: white;
    padding: 0 10px;
    font-size: 14px;
}`,
                js: `document.addEventListener('DOMContentLoaded', function() {
    // Update the clock
    function updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        document.getElementById('clock').textContent = \`\${hours}:\${minutes}\`;
    }
    
    updateClock();
    setInterval(updateClock, 60000);
    
    // Start menu toggle
    document.getElementById('start-button').addEventListener('click', function() {
        document.getElementById('start-menu').classList.toggle('hidden');
    });
    
    // Close start menu when clicking elsewhere
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#start-menu') && !e.target.closest('#start-button')) {
            document.getElementById('start-menu').classList.add('hidden');
        }
    });
});`
            },
            mac: {
                html: `<div id="menu-bar">
    <div class="menu-item apple-menu">
        <img src="apple-icon.png" alt="Apple">
    </div>
    <div class="menu-item">Finder</div>
    <div class="menu-item">File</div>
    <div class="menu-item">Edit</div>
    <div class="menu-item">View</div>
    <div class="menu-right">
        <div class="menu-item" id="clock">12:00</div>
    </div>
</div>
<div id="desktop">
    <!-- Desktop icons go here -->
</div>
<div id="dock">
    <div class="dock-item" data-app="finder">
        <img src="finder-icon.png" alt="Finder">
    </div>
    <div class="dock-item" data-app="browser">
        <img src="safari-icon.png" alt="Safari">
    </div>
</div>`,
                css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

body {
    background-color: #f5f5f7;
    overflow: hidden;
}

#menu-bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 24px;
    background-color: rgba(50, 50, 50, 0.8);
    backdrop-filter: blur(10px);
    color: white;
    display: flex;
    align-items: center;
    padding: 0 15px;
    z-index: 1000;
}

.menu-item {
    margin-right: 20px;
    cursor: pointer;
    font-size: 14px;
}

.menu-right {
    margin-left: auto;
    display: flex;
}

#desktop {
    position: absolute;
    top: 24px;
    left: 0;
    right: 0;
    bottom: 70px;
    overflow: hidden;
}

#dock {
    position: fixed;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    background-color: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    border-radius: 15px;
    padding: 5px;
    display: flex;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.dock-item {
    margin: 5px;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s;
    cursor: pointer;
}

.dock-item:hover {
    transform: scale(1.2);
}

.dock-item img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}`,
                js: `document.addEventListener('DOMContentLoaded', function() {
    // Update the clock
    function updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        document.getElementById('clock').textContent = \`\${hours}:\${minutes}\`;
    }
    
    updateClock();
    setInterval(updateClock, 60000);
    
    // Add dock item hover effect
    const dockItems = document.querySelectorAll('.dock-item');
    dockItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            // Could add more effects here
        });
    });
});`
            },
            linux: {
                html: `<div id="desktop">
    <!-- Desktop icons go here -->
</div>
<div id="panel">
    <div id="app-menu">Applications</div>
    <div class="panel-spacer"></div>
    <div id="system-tray">
        <div class="tray-item" id="clock">12:00</div>
    </div>
</div>
<div id="app-menu-dropdown" class="hidden">
    <div class="menu-category">
        <h3>Accessories</h3>
        <div class="menu-item" data-app="text-editor">Text Editor</div>
        <div class="menu-item" data-app="calculator">Calculator</div>
    </div>
    <div class="menu-category">
        <h3>Internet</h3>
        <div class="menu-item" data-app="browser">Web Browser</div>
    </div>
    <div class="menu-separator"></div>
    <div class="menu-item" data-app="settings">Settings</div>
    <div class="menu-item" id="logout">Log Out</div>
</div>`,
                css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Ubuntu', 'Droid Sans', sans-serif;
}

body {
    background-color: #2b0d56;
    background-image: linear-gradient(to bottom right, #2b0d56, #5e2750);
    overflow: hidden;
}

#desktop {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 28px;
    overflow: hidden;
}

#panel {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 28px;
    background-color: #333333;
    display: flex;
    color: white;
    align-items: center;
    padding: 0 10px;
    box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.3);
}

#app-menu {
    background-color: #5e2750;
    padding: 0 10px;
    height: 100%;
    display: flex;
    align-items: center;
    cursor: pointer;
    font-weight: bold;
}

.panel-spacer {
    flex: 1;
}

#system-tray {
    display: flex;
    align-items: center;
}

.tray-item {
    padding: 0 10px;
    font-size: 12px;
}

#app-menu-dropdown {
    position: absolute;
    bottom: 28px;
    left: 0;
    width: 250px;
    background-color: #333333;
    color: white;
    border-top-right-radius: 5px;
    box-shadow: 2px -2px 5px rgba(0, 0, 0, 0.3);
    padding: 10px;
}

.menu-category h3 {
    font-size: 14px;
    margin-bottom: 5px;
    color: #ddd;
}

.menu-item {
    padding: 5px 10px;
    cursor: pointer;
    border-radius: 3px;
}

.menu-item:hover {
    background-color: #5e2750;
}

.menu-separator {
    height: 1px;
    background-color: #555;
    margin: 5px 0;
}

.hidden {
    display: none;
}`,
                js: `document.addEventListener('DOMContentLoaded', function() {
    // Update the clock
    function updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        document.getElementById('clock').textContent = \`\${hours}:\${minutes}\`;
    }
    
    updateClock();
    setInterval(updateClock, 60000);
    
    // App menu toggle
    document.getElementById('app-menu').addEventListener('click', function(e) {
        document.getElementById('app-menu-dropdown').classList.toggle('hidden');
        e.stopPropagation();
    });
    
    // Close app menu when clicking elsewhere
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#app-menu-dropdown') && !e.target.closest('#app-menu')) {
            document.getElementById('app-menu-dropdown').classList.add('hidden');
        }
    });
    
    // Log out function
    document.getElementById('logout').addEventListener('click', function() {
        if (confirm('Are you sure you want to log out?')) {
            alert('Logged out');
        }
    });
});`
            }
        }
    };

    // Initialize the clock
    initClock();

    // Add event listeners for desktop icons
    document.querySelectorAll('.desktop-icon').forEach(icon => {
        icon.addEventListener('click', function() {
            const appName = this.getAttribute('data-app');
            openApp(appName);
        });

        // Add double click for desktop icons
        icon.addEventListener('dblclick', function() {
            const appName = this.getAttribute('data-app');
            openApp(appName);
        });
    });

    // Start button event listener
    document.getElementById('start-button').addEventListener('click', toggleStartMenu);

    // Start menu item event listeners
    document.querySelectorAll('.start-menu-item').forEach(item => {
        if (item.id !== 'shutdown') {
            item.addEventListener('click', function() {
                const appName = this.getAttribute('data-app');
                openApp(appName);
                hideStartMenu();
            });
        }
    });

    // Shutdown button event listener
    document.getElementById('shutdown').addEventListener('click', function() {
        if (confirm('Are you sure you want to shut down?')) {
            location.reload();
        }
        hideStartMenu();
    });

    // Close start menu when clicking outside
    document.addEventListener('click', function(e) {
        const startMenu = document.getElementById('start-menu');
        const startButton = document.getElementById('start-button');
        
        if (!startMenu.classList.contains('hidden') && 
            !startMenu.contains(e.target) && 
            !startButton.contains(e.target)) {
            hideStartMenu();
        }
    });

    // Function to toggle start menu
    function toggleStartMenu() {
        const startMenu = document.getElementById('start-menu');
        startMenu.classList.toggle('hidden');
    }

    // Function to hide start menu
    function hideStartMenu() {
        document.getElementById('start-menu').classList.add('hidden');
    }

    // Function to update the clock
    function initClock() {
        const clockElement = document.getElementById('clock');
        
        function updateClock() {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            clockElement.textContent = `${hours}:${minutes}`;
        }
        
        updateClock();
        setInterval(updateClock, 60000);
    }

    // Function to open an app
    function openApp(appName) {
        if (OS.apps[appName]) {
            const app = OS.apps[appName];
            const windowId = 'window-' + Date.now();
            
            // Create window from template
            const template = document.getElementById('window-template');
            const windowElement = template.content.cloneNode(true).querySelector('.window');
            windowElement.id = windowId;
            windowElement.setAttribute('data-app', appName);
            
            // Set window properties
            windowElement.querySelector('.window-title').textContent = app.title;
            windowElement.style.width = app.width + 'px';
            windowElement.style.height = app.height + 'px';
            windowElement.style.left = '50px';
            windowElement.style.top = '50px';
            windowElement.style.zIndex = ++OS.zIndex;
            
            // Add window to the DOM
            document.getElementById('windows-container').appendChild(windowElement);
            
            // Add window to the taskbar
            addToTaskbar(windowId, app.title, app.icon);
            
            // Initialize the app
            if (app.init) {
                app.init(windowElement);
            }
            
            // Add window to OS windows array
            OS.windows.push({
                id: windowId,
                element: windowElement,
                app: appName
            });
            
            // Set active window
            setActiveWindow(windowId);
            
            // Add event listeners for window controls
            addWindowControlListeners(windowElement);
            
            // Make window draggable
            makeWindowDraggable(windowElement);
            
            // Make window resizable
            makeWindowResizable(windowElement);
            
            return windowId;
        }
    }

    // Function to add window control listeners
    function addWindowControlListeners(windowElement) {
        // Close button
        windowElement.querySelector('.window-close').addEventListener('click', function() {
            closeWindow(windowElement.id);
        });
        
        // Maximize button
        windowElement.querySelector('.window-maximize').addEventListener('click', function() {
            toggleMaximize(windowElement.id);
        });
        
        // Minimize button
        windowElement.querySelector('.window-minimize').addEventListener('click', function() {
            minimizeWindow(windowElement.id);
        });
        
        // Set active window on click
        windowElement.addEventListener('mousedown', function() {
            setActiveWindow(windowElement.id);
        });
    }

    // Function to make window draggable
    function makeWindowDraggable(windowElement) {
        const titleBar = windowElement.querySelector('.window-titlebar');
        let isDragging = false;
        let offsetX, offsetY;
        
        titleBar.addEventListener('mousedown', function(e) {
            if (e.target === titleBar || e.target === windowElement.querySelector('.window-title')) {
                isDragging = true;
                offsetX = e.clientX - windowElement.offsetLeft;
                offsetY = e.clientY - windowElement.offsetTop;
                setActiveWindow(windowElement.id);
            }
        });
        
        document.addEventListener('mousemove', function(e) {
            if (isDragging) {
                windowElement.style.left = (e.clientX - offsetX) + 'px';
                windowElement.style.top = (e.clientY - offsetY) + 'px';
            }
        });
        
        document.addEventListener('mouseup', function() {
            isDragging = false;
        });
    }

    // Function to make window resizable
    function makeWindowResizable(windowElement) {
        // Implement resize functionality here
        // This is a simplified version without actual resizing
    }

    // Function to set active window
    function setActiveWindow(windowId) {
        // Remove active class from all windows and taskbar items
        document.querySelectorAll('.window').forEach(w => {
            w.style.zIndex = OS.zIndex;
        });
        
        document.querySelectorAll('.taskbar-app').forEach(t => {
            t.classList.remove('active');
        });
        
        // Set active window
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            windowElement.style.zIndex = ++OS.zIndex;
            OS.activeWindow = windowId;
            
            // Set active taskbar item
            const taskbarItem = document.querySelector(`.taskbar-app[data-window="${windowId}"]`);
            if (taskbarItem) {
                taskbarItem.classList.add('active');
            }
        }
    }

    // Function to add app to taskbar
    function addToTaskbar(windowId, title, icon) {
        const taskbarApps = document.getElementById('taskbar-apps');
        const taskbarItem = document.createElement('div');
        taskbarItem.classList.add('taskbar-app');
        taskbarItem.setAttribute('data-window', windowId);
        
        // Create icon img
        const iconImg = document.createElement('img');
        iconImg.src = icon;
        iconImg.style.width = '20px';
        iconImg.style.height = '20px';
        iconImg.style.marginRight = '5px';
        
        taskbarItem.appendChild(iconImg);
        taskbarItem.appendChild(document.createTextNode(title));
        
        taskbarApps.appendChild(taskbarItem);
        
        // Add click event to focus window
        taskbarItem.addEventListener('click', function() {
            const windowElement = document.getElementById(windowId);
            if (windowElement.classList.contains('minimized')) {
                restoreWindow(windowId);
            } else {
                setActiveWindow(windowId);
            }
        });
    }

    // Function to close window
    function closeWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            // Remove from DOM
            windowElement.remove();
            
            // Remove from taskbar
            const taskbarItem = document.querySelector(`.taskbar-app[data-window="${windowId}"]`);
            if (taskbarItem) {
                taskbarItem.remove();
            }
            
            // Remove from OS windows array
            OS.windows = OS.windows.filter(w => w.id !== windowId);
        }
    }

    // Function to minimize window
    function minimizeWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            windowElement.classList.add('minimized');
            windowElement.style.display = 'none';
            
            // Update taskbar
            const taskbarItem = document.querySelector(`.taskbar-app[data-window="${windowId}"]`);
            if (taskbarItem) {
                taskbarItem.classList.remove('active');
            }
        }
    }

    // Function to restore window
    function restoreWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            windowElement.classList.remove('minimized');
            windowElement.style.display = 'flex';
            setActiveWindow(windowId);
        }
    }

    // Function to toggle maximize
    function toggleMaximize(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            if (windowElement.classList.contains('maximized')) {
                // Restore window
                windowElement.classList.remove('maximized');
                windowElement.style.width = windowElement.getAttribute('data-prev-width');
                windowElement.style.height = windowElement.getAttribute('data-prev-height');
                windowElement.style.left = windowElement.getAttribute('data-prev-left');
                windowElement.style.top = windowElement.getAttribute('data-prev-top');
            } else {
                // Maximize window
                windowElement.classList.add('maximized');
                // Save current dimensions
                windowElement.setAttribute('data-prev-width', windowElement.style.width);
                windowElement.setAttribute('data-prev-height', windowElement.style.height);
                windowElement.setAttribute('data-prev-left', windowElement.style.left);
                windowElement.setAttribute('data-prev-top', windowElement.style.top);
                
                // Set to full size (minus taskbar)
                windowElement.style.width = '100%';
                windowElement.style.height = `calc(100% - ${getComputedStyle(document.documentElement).getPropertyValue('--taskbar-height')})`;
                windowElement.style.left = '0';
                windowElement.style.top = '0';
            }
        }
    }

    // Application Initializers
    function initFileExplorer(windowElement) {
        const contentElement = windowElement.querySelector('.window-content');
        const template = document.getElementById('file-explorer-template');
        const fileExplorerElement = template.content.cloneNode(true);
        contentElement.appendChild(fileExplorerElement);
        
        // Set current path
        let currentPath = '/desktop';
        updateFileExplorerContent(windowElement, currentPath);
        
        // Add event listeners for navigation
        const backButton = contentElement.querySelector('.back-button');
        backButton.addEventListener('click', function() {
            // Go up one directory if possible
            if (currentPath !== '/') {
                const parts = currentPath.split('/');
                parts.pop();
                currentPath = parts.join('/') || '/';
                updateFileExplorerContent(windowElement, currentPath);
            }
        });
        
        // Add event listeners for sidebar items
        contentElement.querySelectorAll('.sidebar-item').forEach(item => {
            item.addEventListener('click', function() {
                currentPath = this.getAttribute('data-path');
                updateFileExplorerContent(windowElement, currentPath);
            });
        });
        
        // Add event listener for new folder button
        const newFolderButton = contentElement.querySelector('.new-folder-button');
        newFolderButton.addEventListener('click', function() {
            const folderName = prompt('Enter folder name:');
            if (folderName && folderName.trim() !== '') {
                // Create new folder in current path
                if (!OS.fileSystem[currentPath]) {
                    OS.fileSystem[currentPath] = {};
                }
                
                const fullPath = `${currentPath}/${folderName}`;
                if (!OS.fileSystem[fullPath]) {
                    OS.fileSystem[fullPath] = {};
                    updateFileExplorerContent(windowElement, currentPath);
                } else {
                    alert('A folder with that name already exists.');
                }
            }
        });
    }

    function updateFileExplorerContent(windowElement, path) {
        const contentElement = windowElement.querySelector('.file-explorer-content');
        const addressBar = windowElement.querySelector('.address-bar');
        
        // Update address bar
        addressBar.value = path;
        
        // Clear current content
        contentElement.innerHTML = '';
        
        // Add folders and files to the content
        for (const itemPath in OS.fileSystem) {
            // Check if this item is a direct child of the current path
            if (itemPath !== path && itemPath.startsWith(path + '/') && itemPath.split('/').length === path.split('/').length + 1) {
                const itemName = itemPath.split('/').pop();
                const isFolder = Object.keys(OS.fileSystem[itemPath]).length > 0 || typeof OS.fileSystem[itemPath] === 'object';
                
                // Create file/folder icon
                const iconElement = document.createElement('div');
                iconElement.className = 'file-icon';
                iconElement.setAttribute('data-path', itemPath);
                
                const iconImg = document.createElement('img');
                iconImg.src = isFolder ? 'folder.png' : 'file.png';
                
                const iconText = document.createElement('span');
                iconText.textContent = itemName;
                
                iconElement.appendChild(iconImg);
                iconElement.appendChild(iconText);
                contentElement.appendChild(iconElement);
                
                // Add event listener for double-click
                iconElement.addEventListener('dblclick', function() {
                    if (isFolder) {
                        // Navigate to folder
                        updateFileExplorerContent(windowElement, itemPath);
                    } else {
                        // Open file based on type
                        // This would need file type detection and appropriate app opening
                    }
                });
            }
        }
    }

    function initPaint(windowElement) {
        const contentElement = windowElement.querySelector('.window-content');
        const template = document.getElementById('paint-template');
        const paintElement = template.content.cloneNode(true);
        contentElement.appendChild(paintElement);
        
        const canvas = contentElement.querySelector('.paint-canvas');
        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        let lastX = 0;
        let lastY = 0;
        let tool = 'pencil';
        let brushSize = 3;
        let color = '#000000';
        
        // Clear canvas
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Set up event listeners for tools
        contentElement.querySelectorAll('.tool').forEach(toolBtn => {
            toolBtn.addEventListener('click', function() {
                tool = this.getAttribute('data-tool');
                // Remove active class from all tools
                contentElement.querySelectorAll('.tool').forEach(t => t.classList.remove('active'));
                // Add active class to selected tool
                this.classList.add('active');
            });
        });
        
        // Color picker
        const colorPicker = contentElement.querySelector('.color-picker');
        colorPicker.addEventListener('change', function() {
            color = this.value;
        });
        
        // Brush size
        const brushSizeSelect = contentElement.querySelector('.brush-size');
        brushSizeSelect.addEventListener('change', function() {
            brushSize = parseInt(this.value);
        });
        
        // Clear canvas button
        const clearButton = contentElement.querySelector('.clear-canvas');
        clearButton.addEventListener('click', function() {
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        });
        
        // Save canvas button
        const saveButton = contentElement.querySelector('.save-canvas');
        saveButton.addEventListener('click', function() {
            const fileName = prompt('Enter file name:', 'drawing.png');
            if (fileName) {
                try {
                    const link = document.createElement('a');
                    link.download = fileName;
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                } catch (e) {
                    console.error('Error saving canvas:', e);
                    alert('Failed to save the image.');
                }
            }
        });
        
        // Drawing event listeners
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);
        
        function startDrawing(e) {
            isDrawing = true;
            [lastX, lastY] = [e.offsetX, e.offsetY];
        }
        
        function draw(e) {
            if (!isDrawing) return;
            
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.lineWidth = brushSize;
            
            if (tool === 'eraser') {
                ctx.strokeStyle = 'white';
            } else {
                ctx.strokeStyle = color;
            }
            
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            
            [lastX, lastY] = [e.offsetX, e.offsetY];
        }
        
        function stopDrawing() {
            isDrawing = false;
        }
    }

    function initBrowser(windowElement) {
        const contentElement = windowElement.querySelector('.window-content');
        const template = document.getElementById('browser-template');
        const browserElement = template.content.cloneNode(true);
        contentElement.appendChild(browserElement);
        
        const addressBar = contentElement.querySelector('.browser-address-bar');
        const frame = contentElement.querySelector('.browser-frame');
        const goButton = contentElement.querySelector('.browser-go');
        const backButton = contentElement.querySelector('.browser-back');
        const forwardButton = contentElement.querySelector('.browser-forward');
        const refreshButton = contentElement.querySelector('.browser-refresh');
        
        // Go button
        goButton.addEventListener('click', function() {
            try {
                let url = addressBar.value.trim();
                if (!url.startsWith('http://') && !url.startsWith('https://')) {
                    url = 'https://' + url;
                    addressBar.value = url;
                }
                frame.src = url;
            } catch (e) {
                console.error('Error navigating to URL:', e);
                alert('Failed to navigate to the specified URL.');
            }
        });
        
        // Address bar enter key
        addressBar.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                goButton.click();
            }
        });
        
        // Back button
        backButton.addEventListener('click', function() {
            try {
                frame.contentWindow.history.back();
            } catch (e) {
                console.error('Error navigating back:', e);
            }
        });
        
        // Forward button
        forwardButton.addEventListener('click', function() {
            try {
                frame.contentWindow.history.forward();
            } catch (e) {
                console.error('Error navigating forward:', e);
            }
        });
        
        // Refresh button
        refreshButton.addEventListener('click', function() {
            try {
                frame.src = frame.src;
            } catch (e) {
                console.error('Error refreshing page:', e);
            }
        });
        
        // Update address bar when iframe loads
        frame.addEventListener('load', function() {
            try {
                addressBar.value = frame.contentWindow.location.href;
            } catch (e) {
                // Cross-origin errors may occur
                console.error('Error updating address bar:', e);
            }
        });
    }

    function initRecycleBin(windowElement) {
        const contentElement = windowElement.querySelector('.window-content');
        const template = document.getElementById('recycle-bin-template');
        const recycleBinElement = template.content.cloneNode(true);
        contentElement.appendChild(recycleBinElement);
        
        const emptyBinButton = contentElement.querySelector('.empty-bin');
        const restoreAllButton = contentElement.querySelector('.restore-all');
        
        // Update recycle bin content
        updateRecycleBinContent(windowElement);
        
        // Empty bin button
        emptyBinButton.addEventListener('click', function() {
            if (OS.recycleBin.length === 0) {
                alert('The Recycle Bin is already empty.');
                return;
            }
            
            if (confirm('Are you sure you want to permanently delete all items in the Recycle Bin?')) {
                OS.recycleBin = [];
                updateRecycleBinContent(windowElement);
            }
        });
        
        // Restore all button
        restoreAllButton.addEventListener('click', function() {
            if (OS.recycleBin.length === 0) {
                alert('The Recycle Bin is empty.');
                return;
            }
            
            OS.recycleBin.forEach(item => {
                // Restore the item to the file system
                OS.fileSystem[item.path] = item.data;
            });
            
            OS.recycleBin = [];
            updateRecycleBinContent(windowElement);
            alert('All items have been restored.');
        });
    }

    function updateRecycleBinContent(windowElement) {
        const recycleBinContent = windowElement.querySelector('.recycle-bin-content');
        recycleBinContent.innerHTML = '';
        
        if (OS.recycleBin.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.textContent = 'The Recycle Bin is empty.';
            emptyMessage.style.padding = '20px';
            recycleBinContent.appendChild(emptyMessage);
            return;
        }
        
        OS.recycleBin.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'file-icon';
            
            const iconImg = document.createElement('img');
            iconImg.src = item.isFolder ? 'folder.png' : 'file.png';
            
            const iconText = document.createElement('span');
            iconText.textContent = item.name;
            
            itemElement.appendChild(iconImg);
            itemElement.appendChild(iconText);
            
            // Add restore button
            const restoreButton = document.createElement('button');
            restoreButton.textContent = 'Restore';
            restoreButton.style.marginTop = '5px';
            restoreButton.addEventListener('click', function() {
                // Restore the item to the file system
                OS.fileSystem[item.path] = item.data;
                // Remove from recycle bin
                OS.recycleBin.splice(index, 1);
                updateRecycleBinContent(windowElement);
            });
            
            itemElement.appendChild(restoreButton);
            recycleBinContent.appendChild(itemElement);
        });
    }

    // Improved VM initialization
    function initVM(windowElement) {
        const contentElement = windowElement.querySelector('.window-content');
        const template = document.getElementById('vm-template');
        const vmElement = template.content.cloneNode(true);
        contentElement.appendChild(vmElement);
        
        // Get elements from the VM UI
        const osTemplateSelect = contentElement.querySelector('.os-template-select');
        const osDescription = contentElement.querySelector('.os-description');
        const primaryColorPicker = contentElement.querySelector('.primary-color');
        const backgroundColorPicker = contentElement.querySelector('.background-color');
        const featureCheckboxes = contentElement.querySelectorAll('.feature-options input[type="checkbox"]');
        
        const generateButton = contentElement.querySelector('.generate-os');
        const runButton = contentElement.querySelector('.run-os');
        const stopButton = contentElement.querySelector('.stop-os');
        
        const htmlEditor = contentElement.querySelector('.html-editor');
        const cssEditor = contentElement.querySelector('.css-editor');
        const jsEditor = contentElement.querySelector('.js-editor');
        
        const codeTabs = contentElement.querySelectorAll('.code-tab');
        const codePanels = contentElement.querySelectorAll('.code-panel');
        
        const vmFrame = contentElement.querySelector('.vm-frame');
        const logContent = contentElement.querySelector('.log-content');
        
        // Set default values based on OS template
        osTemplateSelect.addEventListener('change', function() {
            const templateType = this.value;
            if (templateType === 'custom') {
                // Clear editors for custom template
                osDescription.disabled = false;
                osDescription.placeholder = "Describe your custom OS...";
                return;
            }
            
            osDescription.disabled = false;
            
            // Set default colors based on template
            if (templateType === 'windows') {
                primaryColorPicker.value = '#0078d7';
                backgroundColorPicker.value = '#f0f0f0';
                osDescription.value = "A Windows-like OS with a taskbar, start menu, and window system.";
                
                // Load template code
                htmlEditor.value = OS.templates.windows.html;
                cssEditor.value = OS.templates.windows.css;
                jsEditor.value = OS.templates.windows.js;
            } else if (templateType === 'mac') {
                primaryColorPicker.value = '#007aff';
                backgroundColorPicker.value = '#f5f5f7';
                osDescription.value = "A Mac-like OS with a dock, menu bar, and clean interface.";
                
                // Load template code
                htmlEditor.value = OS.templates.mac.html;
                cssEditor.value = OS.templates.mac.css;
                jsEditor.value = OS.templates.mac.js;
            } else if (templateType === 'linux') {
                primaryColorPicker.value = '#5e2750';
                backgroundColorPicker.value = '#2b0d56';
                osDescription.value = "A Linux-like OS with a panel, application menu, and desktop.";
                
                // Load template code
                htmlEditor.value = OS.templates.linux.html;
                cssEditor.value = OS.templates.linux.css;
                jsEditor.value = OS.templates.linux.js;
            } else {
                // Blank template
                htmlEditor.value = '<div id="app">Your OS goes here</div>';
                cssEditor.value = 'body {\n  font-family: sans-serif;\n  margin: 0;\n  padding: 20px;\n}';
                jsEditor.value = '// Your OS JavaScript code';
                osDescription.value = '';
            }
        });
        
        // Tab switching for code editors
        codeTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                
                // Update tabs
                codeTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update panels
                codePanels.forEach(p => p.classList.remove('active'));
                contentElement.querySelector(`#${tabName}-panel`).classList.add('active');
            });
        });
        
        // Generate OS button
        generateButton.addEventListener('click', async function() {
            const osType = osTemplateSelect.value;
            const description = osDescription.value.trim();
            const primaryColor = primaryColorPicker.value;
            const bgColor = backgroundColorPicker.value;
            
            // Get selected features
            const features = {};
            featureCheckboxes.forEach(checkbox => {
                features[checkbox.className.replace('feature-', '')] = checkbox.checked;
            });
            
            if (osType === 'custom' && !description) {
                logMessage(logContent, 'Please enter an OS description for custom OS.', 'error');
                return;
            }
            
            // Disable buttons during generation
            generateButton.disabled = true;
            generateButton.textContent = 'Generating...';
            
            try {
                logMessage(logContent, 'Starting OS generation...', 'info');
                
                // Enable progress tracking
                const progressBarContainer = document.createElement('div');
                progressBarContainer.className = 'progress-bar-container';
                const progressBar = document.createElement('div');
                progressBar.className = 'progress-bar';
                progressBarContainer.appendChild(progressBar);
                logContent.appendChild(progressBarContainer);
                
                // Update progress function
                const updateProgress = (percent) => {
                    progressBar.style.width = `${percent}%`;
                };
                
                // Generate OS using multi-pass approach
                await generateMultiPassOS(
                    osType,
                    description,
                    { primaryColor, bgColor, features },
                    htmlEditor,
                    cssEditor,
                    jsEditor,
                    logContent,
                    updateProgress
                );
                
                // Re-enable buttons
                runButton.disabled = false;
                stopButton.disabled = false;
            } catch (error) {
                logMessage(logContent, `Error generating OS: ${error.message}`, 'error');
            } finally {
                generateButton.disabled = false;
                generateButton.textContent = 'Generate OS';
            }
        });
        
        // Run OS button
        runButton.addEventListener('click', function() {
            try {
                logMessage(logContent, 'Running OS...', 'info');
                
                // Combine HTML, CSS, and JS
                const html = htmlEditor.value;
                const css = cssEditor.value;
                const js = jsEditor.value;
                
                // Create a document for the virtual OS
                const combinedCode = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <style>${css}</style>
                    </head>
                    <body>
                        ${html}
                        <script>${js}</script>
                    </body>
                    </html>
                `;
                
                // Set the iframe content
                const blob = new Blob([combinedCode], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                
                vmFrame.src = url;
                
                logMessage(logContent, 'OS started successfully!', 'success');
            } catch (error) {
                logMessage(logContent, `Error running OS: ${error.message}`, 'error');
            }
        });
        
        // Stop OS button
        stopButton.addEventListener('click', function() {
            try {
                logMessage(logContent, 'Stopping OS...', 'info');
                vmFrame.src = 'about:blank';
                logMessage(logContent, 'OS stopped.', 'success');
            } catch (error) {
                logMessage(logContent, `Error stopping OS: ${error.message}`, 'error');
            }
        });
        
        // Initialize with Windows template
        osTemplateSelect.value = 'windows';
        osTemplateSelect.dispatchEvent(new Event('change'));
    }

    // Function to log messages in the VM
    function logMessage(logElement, message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry log-${type}`;
        logEntry.textContent = `[${timestamp}] ${message}`;
        
        // Style based on message type
        switch(type) {
            case 'error':
                logEntry.style.color = 'red';
                break;
            case 'success':
                logEntry.style.color = 'green';
                break;
            case 'warning':
                logEntry.style.color = 'orange';
                break;
            default:
                logEntry.style.color = 'blue';
        }
        
        logElement.appendChild(logEntry);
        logElement.scrollTop = logElement.scrollHeight;
    }

    // Multi-pass OS generation with improved prompts and templates
    async function generateMultiPassOS(osType, description, options, htmlEditor, cssEditor, jsEditor, logElement, updateProgress) {
        const { primaryColor, bgColor, features } = options;
        
        // Create a base prompt with details about the OS to be generated
        const basePrompt = `OS Type: ${osType}
Description: ${description}
Primary Color: ${primaryColor}
Background Color: ${bgColor}
Features: ${Object.entries(features).filter(([_, enabled]) => enabled).map(([feature]) => feature).join(', ')}

Create a web-based operating system simulation with the following characteristics:
- Clean, modern UI consistent with the ${osType} style
- Responsive layout
- Interactive elements
- Core OS functionality`;

        // If using a template, we'll just customize it
        if (osType !== 'custom' && osType !== 'blank') {
            logMessage(logElement, `Using ${osType} template as base...`, 'info');
            updateProgress(20);
            
            // Get template code
            let { html, css, js } = OS.templates[osType];
            
            // Customize template based on options
            css = css.replace(/--desktop-bg: [^;]+;/, `--desktop-bg: ${bgColor};`)
                    .replace(/--window-titlebar: [^;]+;/, `--window-titlebar: ${primaryColor};`);
            
            // Set the editors with customized template
            htmlEditor.value = html;
            cssEditor.value = css;
            jsEditor.value = js;
            
            logMessage(logElement, `Template customized with selected colors and options.`, 'success');
            updateProgress(100);
            return;
        }
        
        // For custom OS, we'll generate each component with multiple passes
        
        // PASS 1: Generate initial structure (HTML)
        logMessage(logElement, "PASS 1: Generating HTML structure...", 'info');
        updateProgress(10);
        
        await generateOSComponent(
            "HTML", 
            htmlEditor,
            `${basePrompt}

Generate the HTML structure for this OS. Focus on creating a clean, semantic structure that includes all the main UI components described.
Include placeholder elements for components like desktop, taskbar/dock, windows, menus, etc. as appropriate for the OS type.
Do not include <html>, <head>, or <body> tags - just the content that would go inside the body.`,
            logElement
        );
        
        updateProgress(30);
        
        // PASS 2: Generate styling (CSS)
        logMessage(logElement, "PASS 2: Generating CSS styling...", 'info');
        
        // Pass HTML to CSS generation for context
        await generateOSComponent(
            "CSS", 
            cssEditor,
            `${basePrompt}

HTML Structure:
${htmlEditor.value}

Generate the CSS styling for this OS based on the HTML structure above. 
Use the primary color (${primaryColor}) for interactive elements, headers, etc.
Use the background color (${bgColor}) for the desktop/main background.
Create a visually appealing design that matches the OS type style.
Include styles for all elements in the HTML.
Focus on a clean, professional look with attention to details like hover states, transitions, etc.`,
            logElement
        );
        
        updateProgress(60);
        
        // PASS 3: Generate functionality (JavaScript)
        logMessage(logElement, "PASS 3: Generating JavaScript functionality...", 'info');
        
        // Pass both HTML and CSS to JS generation for context
        await generateOSComponent(
            "JavaScript", 
            jsEditor,
            `${basePrompt}

HTML Structure:
${htmlEditor.value}

CSS Styling:
${cssEditor.value}

Generate JavaScript code to make this OS interactive and functional. Include code for:
1. Basic window management (opening, closing, minimizing, moving windows if applicable)
2. Menu interactions (start menu, dropdown menus, etc.)
3. Clock functionality if a clock is present
4. Any other interactive elements shown in the HTML
Focus on creating clean, well-structured code with event listeners for user interactions.
Make sure the code is compatible with modern browsers and doesn't use any external libraries.`,
            logElement
        );
        
        updateProgress(80);
        
        // PASS 4: Validation and Refinement
        logMessage(logElement, "PASS 4: Validating and refining code...", 'info');
        
        await validateAndRefineCode(htmlEditor, cssEditor, jsEditor, logElement);
        
        updateProgress(100);
        
        logMessage(logElement, "OS generation complete! Click 'Run OS' to test it.", 'success');
    }

    // Function to generate a specific OS component with improved prompting
    async function generateOSComponent(componentType, editor, prompt, logElement) {
        const maxRetries = 3;
        let retry = 0;
        let success = false;
        
        while (retry < maxRetries && !success) {
            try {
                logMessage(logElement, `Generating ${componentType} code (attempt ${retry + 1}/${maxRetries})...`, 'info');
                
                // Use more detailed system prompt to get better quality code
                const systemPrompt = `You are an expert OS developer specializing in creating web-based operating system simulations.
You write clean, well-structured, and functional code that works in modern browsers.
Your code should be elegant, efficient, and follow best practices.
Focus on creating realistic, interactive UI components that behave like a real operating system.
Always respond with raw code only, without any markdown formatting or code block markers.`;

                // Use the LLM to generate code
                const completion = await websim.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: systemPrompt
                        },
                        {
                            role: "user",
                            content: prompt
                        }
                    ]
                });

                // Get the generated code and clean it
                let generatedCode = completion.content.trim();
                
                // Remove any markdown code block markers
                generatedCode = removeCodeBlockMarkers(generatedCode, componentType);
                
                // Update the editor with the cleaned code
                editor.value = generatedCode;
                
                logMessage(logElement, `${componentType} code generated successfully!`, 'success');
                success = true;
            } catch (error) {
                retry++;
                logMessage(logElement, `Error generating ${componentType} code: ${error.message}`, 'error');
                
                if (retry >= maxRetries) {
                    throw new Error(`Failed to generate ${componentType} code after ${maxRetries} attempts.`);
                }
                
                // Wait before retrying
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    }

    // Helper function to remove code block markers from generated code
    function removeCodeBlockMarkers(code, componentType) {
        // Remove opening code block markers like ```html, ```css, ```js, ```javascript, etc.
        const langPattern = new RegExp(`\`\`\`(?:${componentType.toLowerCase()}|html|css|js|javascript)?\n?`, 'gi');
        code = code.replace(langPattern, '');
        
        // Remove generic closing code block markers like ```
        code = code.replace(/\`\`\`\n?/g, '');
        
        return code;
    }

    // Function to validate and refine the generated code
    async function validateAndRefineCode(htmlEditor, cssEditor, jsEditor, logElement) {
        logMessage(logElement, "Starting code validation and refinement...", 'info');
        
        // Validate and fix HTML
        const htmlIssues = validateHTML(htmlEditor.value);
        if (htmlIssues.length > 0) {
            logMessage(logElement, `Found ${htmlIssues.length} issues in HTML. Attempting to fix...`, 'warning');
            const fixedHtml = await fixCodeIssues("HTML", htmlEditor.value, htmlIssues, logElement);
            htmlEditor.value = fixedHtml;
        } else {
            logMessage(logElement, "HTML validation passed.", 'success');
        }
        
        // Validate and fix JavaScript
        try {
            // Try to parse the JS to check for syntax errors
            new Function(jsEditor.value);
            logMessage(logElement, "JavaScript syntax is valid.", 'success');
        } catch (error) {
            logMessage(logElement, `JavaScript syntax error: ${error.message}`, 'error');
            
            // Fix JS issues
            const fixedJs = await fixCodeIssues("JavaScript", jsEditor.value, [error.message], logElement);
            jsEditor.value = fixedJs;
        }
        
        // Enhancement pass - make sure all components work together
        logMessage(logElement, "Running final enhancement pass to ensure all components work together...", 'info');
        
        const enhancementPrompt = `Review and enhance this operating system code to ensure all components work together properly:

HTML:
${htmlEditor.value}

CSS:
${cssEditor.value}

JavaScript:
${jsEditor.value}

Please check for and fix any issues with:
1. Element IDs and class references between HTML and JS
2. Missing event handlers
3. Incomplete functionality
4. Cross-component compatibility

Return only the fixed JavaScript code without any comments or explanations.`;

        try {
            // Enhance the JavaScript to ensure components work together
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: "You are an expert in web application debugging and enhancement. Fix and improve the provided code to ensure it works correctly as a cohesive system."
                    },
                    {
                        role: "user",
                        content: enhancementPrompt
                    }
                ]
            });
            
            // Update the JS with enhanced code
            const enhancedJs = removeCodeBlockMarkers(completion.content, "JavaScript");
            jsEditor.value = enhancedJs;
            
            logMessage(logElement, "Final enhancement completed. Code is ready to run.", 'success');
        } catch (error) {
            logMessage(logElement, `Enhancement error: ${error.message}. Using current code.`, 'warning');
        }
    }

    // Function to validate HTML (simple validation)
    function validateHTML(html) {
        const issues = [];
        
        // Check for unclosed tags (simplified check)
        const openTags = [];
        const tagPattern = /<\/?([a-z][a-z0-9]*)\b[^>]*>/gi;
        let match;
        
        while ((match = tagPattern.exec(html)) !== null) {
            const fullTag = match[0];
            const tagName = match[1].toLowerCase();
            
            // Skip self-closing tags
            if (fullTag.endsWith('/>') || ['input', 'img', 'br', 'hr', 'meta', 'link'].includes(tagName)) {
                continue;
            }
            
            // Check if opening or closing tag
            if (fullTag.startsWith('</')) {
                // Closing tag
                if (openTags.length === 0 || openTags[openTags.length - 1] !== tagName) {
                    issues.push(`Unexpected closing tag </span>`);
                } else {
                    openTags.pop();
                }
            } else {
                // Opening tag
                openTags.push(tagName);
            }
        }
        
        // Check for unclosed tags
        if (openTags.length > 0) {
            openTags.forEach(tag => {
                issues.push(`Unclosed tag <${tag}>`);
            });
        }
        
        // Check for HTML document tags that shouldn't be present
        if (html.includes('<html') || html.includes('<!DOCTYPE') || html.includes('<head') || html.includes('<body')) {
            issues.push("Contains document structure tags (html, doctype, head, body) that should not be included");
        }
        
        return issues;
    }

    // Function to fix code issues using LLM
    async function fixCodeIssues(componentType, code, issues, logElement) {
        logMessage(logElement, `Attempting to fix ${componentType} issues...`, 'info');
        
        try {
            const issuesText = issues.join('\n- ');
            
            const prompt = `Fix the following ${componentType} code that has these issues:
- ${issuesText}

Code to fix:
${code}

Return only the fixed code without any comments, explanations, or markdown code blocks.`;

            // Use the LLM to fix the code
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are an expert in fixing ${componentType} code issues. Return only the fixed code without any additional text or markdown formatting.`
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            });

            // Clean up the fixed code
            let fixedCode = completion.content.trim();
            fixedCode = removeCodeBlockMarkers(fixedCode, componentType);

            logMessage(logElement, `${componentType} code fixed!`, 'success');
            return fixedCode;
        } catch (error) {
            logMessage(logElement, `Error fixing ${componentType} code: ${error.message}`, 'error');
            return code; // Return the original code if fixing fails
        }
    }
});
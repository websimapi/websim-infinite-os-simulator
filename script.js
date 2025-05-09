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
        const clearLogButton = contentElement.querySelector('.clear-log');
        
        const htmlEditor = contentElement.querySelector('.html-editor');
        const cssEditor = contentElement.querySelector('.css-editor');
        const jsEditor = contentElement.querySelector('.js-editor');
        
        const codeTabs = contentElement.querySelectorAll('.code-tab');
        const codePanels = contentElement.querySelectorAll('.code-panel');
        
        const vmFrame = contentElement.querySelector('.vm-frame');
        const logContent = contentElement.querySelector('.log-content');
        const stepIndicators = contentElement.querySelectorAll('.step');
        
        // Initialize code validation markers
        const htmlValidMarker = document.createElement('div');
        htmlValidMarker.className = 'validation-marker';
        contentElement.querySelector('#html-panel').appendChild(htmlValidMarker);
        
        const cssValidMarker = document.createElement('div');
        cssValidMarker.className = 'validation-marker';
        contentElement.querySelector('#css-panel').appendChild(cssValidMarker);
        
        const jsValidMarker = document.createElement('div');
        jsValidMarker.className = 'validation-marker';
        contentElement.querySelector('#js-panel').appendChild(jsValidMarker);
        
        // State management
        let currentGeneration = {
            status: 'idle', // idle, generating, complete, error
            validations: {
                html: false,
                css: false,
                js: false,
                integration: false
            },
            errors: {
                html: [],
                css: [],
                js: [],
                integration: []
            }
        };

        // Set default values based on OS template
        osTemplateSelect.addEventListener('change', function() {
            const templateType = this.value;
            
            // Reset validation states
            resetValidationState();
            
            if (templateType === 'custom') {
                // Clear editors for custom template
                osDescription.disabled = false;
                osDescription.placeholder = "Describe your custom OS in detail...";
                osDescription.value = "";
                return;
            }
            
            osDescription.disabled = false;
            
            // Set default colors based on template
            if (templateType === 'windows') {
                primaryColorPicker.value = '#0078d7';
                backgroundColorPicker.value = '#f0f0f0';
                osDescription.value = "A Windows-like OS with a taskbar, start menu, and window system. Should have desktop icons and support window management operations.";
                
                // Load template code
                htmlEditor.value = OS.templates.windows.html;
                cssEditor.value = OS.templates.windows.css;
                jsEditor.value = OS.templates.windows.js;
                
                // Validate code
                validateTemplateCode('windows');
            } else if (templateType === 'mac') {
                primaryColorPicker.value = '#007aff';
                backgroundColorPicker.value = '#f5f5f7';
                osDescription.value = "A Mac-like OS with a dock, menu bar, and clean interface. Should have the classic Apple menu and dock with magnification effect.";
                
                // Load template code
                htmlEditor.value = OS.templates.mac.html;
                cssEditor.value = OS.templates.mac.css;
                jsEditor.value = OS.templates.mac.js;
                
                // Validate code
                validateTemplateCode('mac');
            } else if (templateType === 'linux') {
                primaryColorPicker.value = '#5e2750';
                backgroundColorPicker.value = '#2b0d56';
                osDescription.value = "A Linux-like OS with a panel, application menu, and desktop. Should resemble Ubuntu with a left-side dock and top panel.";
                
                // Load template code
                htmlEditor.value = OS.templates.linux.html;
                cssEditor.value = OS.templates.linux.css;
                jsEditor.value = OS.templates.linux.js;
                
                // Validate code
                validateTemplateCode('linux');
            } else {
                // Blank template
                htmlEditor.value = '<div id="app">Your OS goes here</div>';
                cssEditor.value = 'body {\n  font-family: sans-serif;\n  margin: 0;\n  padding: 20px;\n}';
                jsEditor.value = '// Your OS JavaScript code';
                osDescription.value = '';
                
                resetValidationState();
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
        
        // Real-time code validation on editor changes
        htmlEditor.addEventListener('input', debounce(() => validateHTML(htmlEditor.value, htmlValidMarker), 1000));
        cssEditor.addEventListener('input', debounce(() => validateCSS(cssEditor.value, cssValidMarker), 1000));
        jsEditor.addEventListener('input', debounce(() => validateJS(jsEditor.value, jsValidMarker), 1000));
        
        // Clear log button
        clearLogButton.addEventListener('click', function() {
            logContent.innerHTML = '';
            logMessage(logContent, "Log cleared", 'info');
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
            
            // Reset validation state
            resetValidationState();
            
            // Reset step indicators
            stepIndicators.forEach(step => {
                step.classList.remove('active', 'completed');
            });
            stepIndicators[0].classList.add('active');
            
            // Disable buttons during generation
            generateButton.disabled = true;
            generateButton.innerHTML = '<div class="spinner"></div> Generating...';
            runButton.disabled = true;
            stopButton.disabled = true;
            
            try {
                logMessage(logContent, 'Starting OS generation process...', 'phase');
                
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
                
                // Generate OS using enhanced multi-step approach
                await enhancedMultiStepOSGeneration(
                    osType,
                    description,
                    { primaryColor, bgColor, features },
                    htmlEditor,
                    cssEditor,
                    jsEditor,
                    logContent,
                    updateProgress,
                    stepIndicators
                );
                
                // Re-enable buttons
                runButton.disabled = false;
                stopButton.disabled = true; // Keep disabled until run is clicked
            } catch (error) {
                logMessage(logContent, `Error generating OS: ${error.message}`, 'error');
                // Show specific error details if available
                if (error.details) {
                    logMessage(logContent, `Error details: ${error.details}`, 'error');
                }
            } finally {
                generateButton.disabled = false;
                generateButton.innerHTML = '<img src="ai_assistant.png" class="ai-icon" alt="AI">Generate OS';
            }
        });
        
        // Run OS button
        runButton.addEventListener('click', function() {
            try {
                logMessage(logContent, 'Running OS...', 'info');
                
                // Final validation before running
                if (!currentGeneration.validations.html || !currentGeneration.validations.css || !currentGeneration.validations.js) {
                    if (confirm('There are validation issues with your code. Run anyway?') === false) {
                        return;
                    }
                }
                
                // Combine HTML, CSS, and JS
                const html = htmlEditor.value;
                const css = cssEditor.value;
                const js = jsEditor.value;
                
                // Create a document for the virtual OS
                const combinedCode = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Generated OS</title>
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
                
                // Enable stop button and disable run button
                stopButton.disabled = false;
                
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
                stopButton.disabled = true;
                logMessage(logContent, 'OS stopped.', 'success');
            } catch (error) {
                logMessage(logContent, `Error stopping OS: ${error.message}`, 'error');
            }
        });
        
        // Preview controls
        const refreshPreviewButton = contentElement.querySelector('.refresh-preview');
        if (refreshPreviewButton) {
            refreshPreviewButton.addEventListener('click', function() {
                if (vmFrame.src && vmFrame.src !== 'about:blank') {
                    vmFrame.src = vmFrame.src;
                }
            });
        }
        
        // Initialize with Windows template
        osTemplateSelect.value = 'windows';
        osTemplateSelect.dispatchEvent(new Event('change'));
        
        // Function to validate template code
        function validateTemplateCode(templateType) {
            if (!OS.templates[templateType]) return;
            
            // Validate HTML
            validateHTML(OS.templates[templateType].html, htmlValidMarker);
            
            // Validate CSS
            validateCSS(OS.templates[templateType].css, cssValidMarker);
            
            // Validate JS
            validateJS(OS.templates[templateType].js, jsValidMarker);
        }
        
        // Function to reset validation state
        function resetValidationState() {
            currentGeneration = {
                status: 'idle',
                validations: {
                    html: false,
                    css: false,
                    js: false,
                    integration: false
                },
                errors: {
                    html: [],
                    css: [],
                    js: [],
                    integration: []
                }
            };
            
            // Reset validation markers
            htmlValidMarker.className = 'validation-marker';
            htmlValidMarker.textContent = '';
            
            cssValidMarker.className = 'validation-marker';
            cssValidMarker.textContent = '';
            
            jsValidMarker.className = 'validation-marker';
            jsValidMarker.textContent = '';
        }
        
        // Function to validate HTML
        function validateHTML(html, marker) {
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
            
            // Update validation state
            currentGeneration.validations.html = issues.length === 0;
            currentGeneration.errors.html = issues;
            
            // Update marker
            if (issues.length === 0) {
                marker.className = 'validation-marker valid';
                marker.textContent = 'Valid ✓';
            } else {
                marker.className = 'validation-marker invalid';
                marker.textContent = `${issues.length} issue${issues.length > 1 ? 's' : ''}`;
                
                // Add tooltip
                marker.title = issues.join('\n');
            }
            
            return issues;
        }
        
        // Function to validate CSS (simple validation)
        function validateCSS(css, marker) {
            const issues = [];
            
            // Check for unbalanced braces
            let openBraces = 0;
            for (let i = 0; i < css.length; i++) {
                if (css[i] === '{') openBraces++;
                if (css[i] === '}') openBraces--;
                
                if (openBraces < 0) {
                    issues.push("Unbalanced braces: extra closing brace");
                    break;
                }
            }
            
            if (openBraces > 0) {
                issues.push("Unbalanced braces: missing closing brace");
            }
            
            // Check for invalid color values
            const colorRegex = /#([0-9A-F]{3}){1,2}\b|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(?:0|0?\.\d+|1)\s*\)/gi;
            const colorMatches = css.match(colorRegex) || [];
            
            // Update validation state
            currentGeneration.validations.css = issues.length === 0;
            currentGeneration.errors.css = issues;
            
            // Update marker
            if (issues.length === 0) {
                marker.className = 'validation-marker valid';
                marker.textContent = 'Valid ✓';
            } else {
                marker.className = 'validation-marker invalid';
                marker.textContent = `${issues.length} issue${issues.length > 1 ? 's' : ''}`;
                
                // Add tooltip
                marker.title = issues.join('\n');
            }
            
            return issues;
        }
        
        // Function to validate JavaScript
        function validateJS(js, marker) {
            const issues = [];
            
            try {
                // Try to parse the JS to check for syntax errors
                new Function(js);
            } catch (error) {
                issues.push(error.message);
            }
            
            // Update validation state
            currentGeneration.validations.js = issues.length === 0;
            currentGeneration.errors.js = issues;
            
            // Update marker
            if (issues.length === 0) {
                marker.className = 'validation-marker valid';
                marker.textContent = 'Valid ✓';
            } else {
                marker.className = 'validation-marker invalid';
                marker.textContent = `${issues.length} issue${issues.length > 1 ? 's' : ''}`;
                
                // Add tooltip
                marker.title = issues.join('\n');
            }
            
            return issues;
        }
        
        // Debounce function to limit validation frequency
        function debounce(func, wait) {
            let timeout;
            return function() {
                const context = this;
                const args = arguments;
                clearTimeout(timeout);
                timeout = setTimeout(() => func.apply(context, args), wait);
            };
        }
    }

    // Enhanced function to log messages in the VM with better formatting
    function logMessage(logElement, message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry log-${type}`;
        
        // For phase messages, add extra styling
        if (type === 'phase') {
            logEntry.innerHTML = `<strong>[${timestamp}] ${message}</strong>`;
        } else {
            logEntry.innerHTML = `[${timestamp}] ${message}`;
        }
        
        logElement.appendChild(logEntry);
        logElement.scrollTop = logElement.scrollHeight;
    }

    // Enhanced multi-step OS generation with improved validation
    async function enhancedMultiStepOSGeneration(osType, description, options, htmlEditor, cssEditor, jsEditor, logElement, updateProgress, stepIndicators) {
        const { primaryColor, bgColor, features } = options;
        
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
            
            // Validate all components
            await validateAllComponents(htmlEditor, cssEditor, jsEditor, logElement);
            
            updateProgress(100);
            
            // Update step indicators
            stepIndicators.forEach(step => step.classList.add('completed'));
            
            return;
        }
        
        // For custom OS, we'll use an enhanced multi-step generation
        
        // Create a base prompt with details about the OS to be generated
        const basePrompt = `OS Type: ${osType === 'custom' ? 'Custom' : 'Blank'}
Description: ${description}
Primary Color: ${primaryColor}
Background Color: ${bgColor}
Features: ${Object.entries(features).filter(([_, enabled]) => enabled).map(([feature]) => feature).join(', ')}

You are creating a web-based operating system simulation with these characteristics:
- Clean, modern UI with a cohesive design
- Interactive elements that respond to user actions
- Core OS functionality like window management, taskbar/dock, etc.
- Visual styling using the specified colors`;

        // STEP 1: Initial Planning & Architecture
        logMessage(logElement, "STEP 1: Planning OS Architecture", 'phase');
        updateProgress(10);
        stepIndicators[0].classList.add('active');
        
        // Generate OS architecture plan with multiple attempts if needed
        const architecturePlan = await generateWithRetry(
            "Planning", 
            `${basePrompt}

Before writing any code, create a clear plan for this operating system.
Define:
1. The core UI components (desktop, taskbar/dock, windows, etc.)
2. The interaction model (how users will interact with the OS)
3. The feature set (what functionality will be included)
4. The technical architecture (how components will communicate)

Do NOT write any code yet. Just create a structured plan.`,
            logElement,
            3
        );
        
        // Log the architecture plan
        logMessage(logElement, "Architecture planning complete", 'success');
        logMessage(logElement, "Components identified and structured", 'info');
        
        // STEP 2: Generate HTML Structure
        logMessage(logElement, "STEP 2: Generating HTML Structure", 'phase');
        updateProgress(25);
        stepIndicators[0].classList.remove('active');
        stepIndicators[0].classList.add('completed');
        stepIndicators[1].classList.add('active');
        
        await generateOSComponent(
            "HTML", 
            htmlEditor,
            `${basePrompt}

OS Architecture Plan:
${architecturePlan}

Generate ONLY the HTML structure for this OS based on the architecture plan.
Create a clean, semantic structure with appropriate IDs and classes for styling and JavaScript interaction.
Include all necessary UI components like desktop, taskbar/dock, windows, etc.
Use appropriate HTML5 elements for semantic structure.
Do NOT include <html>, <head>, or <body> tags - just the content that would go inside the body.`,
            logElement,
            3 // max retries
        );
        
        // Validate HTML
        const htmlIssues = validateHTML(htmlEditor.value, document.querySelector('.validation-marker'));
        if (htmlIssues.length > 0) {
            logMessage(logElement, `Found ${htmlIssues.length} HTML issues. Attempting to fix...`, 'warning');
            
            // Fix HTML issues
            await fixCodeIssues("HTML", htmlEditor, htmlIssues, logElement);
        } else {
            logMessage(logElement, "HTML validation passed", 'success');
        }
        
        // STEP 3: Generate CSS Styling
        logMessage(logElement, "STEP 3: Generating CSS Styling", 'phase');
        updateProgress(45);
        stepIndicators[1].classList.remove('active');
        stepIndicators[1].classList.add('completed');
        stepIndicators[2].classList.add('active');
        
        await generateOSComponent(
            "CSS", 
            cssEditor,
            `${basePrompt}

OS Architecture Plan:
${architecturePlan}

HTML Structure:
${htmlEditor.value}

Generate ONLY the CSS styling for this OS based on the architecture plan and HTML structure.
Create a cohesive visual design using:
- Primary color (${primaryColor}) for interactive elements, accents, etc.
- Background color (${bgColor}) for the desktop/main background.
- Appropriate styling for all UI components (windows, taskbar/dock, buttons, etc.)
- Visual feedback for interactive elements (hover, active states)
- Clean transitions and animations where appropriate

Ensure the styling is comprehensive, covering all elements in the HTML structure.`,
            logElement,
            3 // max retries
        );
        
        // Validate CSS
        const cssIssues = validateCSS(cssEditor.value, document.querySelector('#css-panel .validation-marker'));
        if (cssIssues.length > 0) {
            logMessage(logElement, `Found ${cssIssues.length} CSS issues. Attempting to fix...`, 'warning');
            
            // Fix CSS issues
            await fixCodeIssues("CSS", cssEditor, cssIssues, logElement);
        } else {
            logMessage(logElement, "CSS validation passed", 'success');
        }
        
        // STEP 4: Generate JavaScript Functionality
        logMessage(logElement, "STEP 4: Generating JavaScript Functionality", 'phase');
        updateProgress(65);
        stepIndicators[2].classList.remove('active');
        stepIndicators[2].classList.add('completed');
        stepIndicators[3].classList.add('active');
        
        await generateOSComponent(
            "JavaScript", 
            jsEditor,
            `${basePrompt}

OS Architecture Plan:
${architecturePlan}

HTML Structure:
${htmlEditor.value}

CSS Styling:
${cssEditor.value}

Generate ONLY the JavaScript code to make this OS interactive and functional.
Focus on:
1. Core window management (creating, opening, closing, minimizing, moving windows)
2. UI interactions (menus, buttons, taskbar/dock)
3. System functionality (clock, notifications, etc.)
4. Event handling for all interactive elements

Ensure the code is well-structured, commented where necessary, and follows best practices.
The code should initialize when the document is loaded and not rely on any external libraries.`,
            logElement,
            3 // max retries
        );
        
        // Validate JavaScript
        const jsIssues = validateJS(jsEditor.value, document.querySelector('#js-panel .validation-marker'));
        if (jsIssues.length > 0) {
            logMessage(logElement, `Found ${jsIssues.length} JavaScript issues. Attempting to fix...`, 'warning');
            
            // Fix JavaScript issues
            await fixCodeIssues("JavaScript", jsEditor, jsIssues, logElement);
        } else {
            logMessage(logElement, "JavaScript validation passed", 'success');
        }
        
        // STEP 5: Integration Validation & Enhancement
        logMessage(logElement, "STEP 5: Integration Validation & Enhancement", 'phase');
        updateProgress(85);
        stepIndicators[3].classList.remove('active');
        stepIndicators[3].classList.add('completed');
        stepIndicators[4].classList.add('active');
        
        // Validate all components together
        await validateAndEnhanceIntegration(htmlEditor, cssEditor, jsEditor, logElement);
        
        // STEP 6: Final Polishing
        logMessage(logElement, "STEP 6: Final Polishing", 'phase');
        updateProgress(95);
        stepIndicators[4].classList.remove('active');
        stepIndicators[4].classList.add('completed');
        
        // Final polish and bug fixing
        await finalPolish(htmlEditor, cssEditor, jsEditor, logElement);
        
        updateProgress(100);
        logMessage(logElement, "OS generation successfully completed!", 'success');
        logMessage(logElement, "Click 'Run OS' to test your generated operating system", 'info');
    }

    // Function to generate a specific OS component with retry capability
    async function generateOSComponent(componentType, editor, prompt, logElement, maxRetries = 3) {
        let retry = 0;
        let success = false;
        
        while (retry < maxRetries && !success) {
            try {
                logMessage(logElement, `Generating ${componentType} code (attempt ${retry + 1}/${maxRetries})...`, 'info');
                
                // Enhanced system prompt with more detailed guidance
                const systemPrompt = `You are an expert OS developer specializing in web-based operating system simulations.
You write clean, well-structured, and functional code that works in modern browsers.
Your code is elegant, efficient, and follows best practices.
Generate ONLY raw ${componentType} code with no explanation, no markdown formatting, and no code block markers.`;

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
                
                // Clean up markdown code blocks if they exist
                generatedCode = cleanGeneratedCode(generatedCode, componentType);
                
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

    // Improved function to clean generated code
    function cleanGeneratedCode(code, type) {
        // Define patterns to match code blocks for different types
        const patterns = {
            'HTML': /```html\s*([\s\S]*?)```|HTML:?\s*([\s\S]*?)(?=CSS:?|JavaScript:?|```css|```js|$)/i,
            'CSS': /```css\s*([\s\S]*?)```|CSS:?\s*([\s\S]*?)(?=HTML:?|JavaScript:?|```html|```js|$)/i,
            'JavaScript': /```(?:js|javascript)\s*([\s\S]*?)```|JavaScript:?\s*([\s\S]*?)(?=HTML:?|CSS:?|```html|```css|$)/i
        };
        
        // Check if the code is wrapped in a code block
        const pattern = patterns[type] || /```(?:\w+)?\s*([\s\S]*?)```/i;
        let cleanedCode = code;
        
        // If there are code blocks, extract the content from them
        const matches = code.match(pattern);
        if (matches && matches.length > 0) {
            // Extract the content from the first code block
            const match = pattern.exec(code);
            if (match && match[1]) {
                cleanedCode = match[1].trim();
            }
        }
        
        // Remove any remaining code block markers
        cleanedCode = cleanedCode.replace(/```\w*\n?/g, '').replace(/```/g, '');
        
        return cleanedCode;
    }

    // Function to generate with retry mechanism and error handling
    async function generateWithRetry(taskName, prompt, logElement, maxRetries = 3) {
        let retry = 0;
        
        while (retry < maxRetries) {
            try {
                logMessage(logElement, `${taskName} (attempt ${retry + 1}/${maxRetries})...`, 'info');
                
                const completion = await websim.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: `You are an expert OS architect focusing on clarity and completeness. Provide detailed, structured responses.`
                        },
                        {
                            role: "user",
                            content: prompt
                        }
                    ]
                });
                
                return completion.content.trim();
            } catch (error) {
                retry++;
                logMessage(logElement, `Error in ${taskName}: ${error.message}`, 'error');
                
                if (retry >= maxRetries) {
                    throw new Error(`Failed ${taskName} after ${maxRetries} attempts.`);
                }
                
                // Exponential backoff
                const delay = 1000 * Math.pow(2, retry - 1);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }

    // Function to fix code issues using AI
    async function fixCodeIssues(componentType, editor, issues, logElement) {
        logMessage(logElement, `Attempting to fix ${componentType} issues...`, 'info');
        
        try {
            const issuesText = issues.join('\n- ');
            const currentCode = editor.value;
            
            const prompt = `Fix the following ${componentType} code that has these issues:
- ${issuesText}

Current code:
${currentCode}

Return ONLY the fixed code without any explanations, comments, or markdown formatting.`;

            // Use the LLM to fix the code
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are an expert in fixing ${componentType} code issues. Return only the fixed code without any additional text, explanations, or markdown formatting.`
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            });

            // Clean up the fixed code
            let fixedCode = completion.content.trim();
            fixedCode = cleanGeneratedCode(fixedCode, componentType);

            // Update the editor
            editor.value = fixedCode;
            
            logMessage(logElement, `${componentType} code fixed successfully!`, 'success');
            return true;
        } catch (error) {
            logMessage(logElement, `Error fixing ${componentType} code: ${error.message}`, 'error');
            return false;
        }
    }

    // Function to validate and enhance the integration between HTML/CSS/JS
    async function validateAndEnhanceIntegration(htmlEditor, cssEditor, jsEditor, logElement) {
        logMessage(logElement, "Validating integration between HTML, CSS, and JavaScript...", 'info');
        
        try {
            const html = htmlEditor.value;
            const css = cssEditor.value;
            const js = jsEditor.value;
            
            // Check for element ID/class consistency
            const htmlIds = extractIds(html);
            const jsIds = findReferencedIds(js);
            const htmlClasses = extractClasses(html);
            const jsClasses = findReferencedClasses(js);
            
            const missingIds = jsIds.filter(id => !htmlIds.includes(id));
            const missingClasses = jsClasses.filter(cls => !htmlClasses.includes(cls));
            
            if (missingIds.length > 0 || missingClasses.length > 0) {
                logMessage(logElement, "Found integration issues between HTML and JavaScript:", 'warning');
                
                if (missingIds.length > 0) {
                    logMessage(logElement, `JavaScript references IDs that don't exist in HTML: ${missingIds.join(', ')}`, 'warning');
                }
                
                if (missingClasses.length > 0) {
                    logMessage(logElement, `JavaScript references classes that don't exist in HTML: ${missingClasses.join(', ')}`, 'warning');
                }
                
                // Fix integration issues
                await enhanceIntegration(htmlEditor, cssEditor, jsEditor, { missingIds, missingClasses }, logElement);
            } else {
                logMessage(logElement, "Integration validation passed!", 'success');
            }
            
            // Enhance code integration
            logMessage(logElement, "Enhancing code integration and fixing any remaining issues...", 'info');
            await enhanceIntegration(htmlEditor, cssEditor, jsEditor, null, logElement);
            
        } catch (error) {
            logMessage(logElement, `Error during integration validation: ${error.message}`, 'error');
        }
    }

    // Function to extract all IDs from HTML
    function extractIds(html) {
        const idRegex = /id=["']([^"']+)["']/g;
        const ids = [];
        let match;
        
        while ((match = idRegex.exec(html)) !== null) {
            ids.push(match[1]);
        }
        
        return ids;
    }

    // Function to extract all classes from HTML
    function extractClasses(html) {
        const classRegex = /class=["']([^"']+)["']/g;
        const classes = [];
        let match;
        
        while ((match = classRegex.exec(html)) !== null) {
            // Split multiple classes within a single class attribute
            const classNames = match[1].split(/\s+/);
            classes.push(...classNames);
        }
        
        return [...new Set(classes)]; // Remove duplicates
    }

    // Function to find IDs referenced in JavaScript
    function findReferencedIds(js) {
        // Look for common patterns like getElementById, querySelector('#id'), etc.
        const idPatterns = [
            /getElementById\(["']([^"']+)["']\)/g,
            /querySelector\(["']#([^"']+)["']\)/g,
            /querySelectorAll\(["']#([^"']+)["']\)/g
        ];
        
        const ids = [];
        
        idPatterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(js)) !== null) {
                ids.push(match[1]);
            }
        });
        
        return [...new Set(ids)]; // Remove duplicates
    }

    // Function to find classes referenced in JavaScript
    function findReferencedClasses(js) {
        // Look for common patterns like getElementsByClassName, querySelector('.class'), etc.
        const classPatterns = [
            /getElementsByClassName\(["']([^"']+)["']\)/g,
            /querySelector\(["']\.([^"']+)["']\)/g,
            /querySelectorAll\(["']\.([^"']+)["']\)/g
        ];
        
        const classes = [];
        
        classPatterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(js)) !== null) {
                // Handle potential multi-class selectors like '.class1.class2'
                const classNames = match[1].split('.');
                classes.push(...classNames);
            }
        });
        
        return [...new Set(classes)]; // Remove duplicates
    }

    // Function to enhance integration between components
    async function enhanceIntegration(htmlEditor, cssEditor, jsEditor, issues, logElement) {
        try {
            let issuesText = "";
            if (issues) {
                if (issues.missingIds.length > 0) {
                    issuesText += `Missing HTML IDs referenced in JavaScript: ${issues.missingIds.join(', ')}\n`;
                }
                if (issues.missingClasses.length > 0) {
                    issuesText += `Missing HTML classes referenced in JavaScript: ${issues.missingClasses.join(', ')}\n`;
                }
            }
            
            const prompt = `Enhance the integration between these HTML, CSS, and JavaScript components.
${issuesText ? `Fix these specific issues:\n${issuesText}\n` : ''}
Ensure all code works together seamlessly, with proper event handling and interaction.

HTML:
${htmlEditor.value}

CSS:
${cssEditor.value}

JavaScript:
${jsEditor.value}

Analyze and enhance all three components to ensure they work together properly.
1. Fix any identifier mismatches (IDs, classes) between HTML and JavaScript
2. Ensure CSS selectors match HTML elements
3. Fix any missing event handlers or incomplete functionality
4. Add any missing functionality needed for core OS features
5. Implement proper initialization in the JavaScript

Return all three components (HTML, CSS, JavaScript) fixed and enhanced.`;

            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: "You are an expert in web application integration, ensuring HTML, CSS, and JavaScript work together perfectly. Return the enhanced code for all three components."
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            });

            // Parse the response to separate HTML, CSS, and JS
            const response = completion.content;
            
            // Try to extract components using pattern matching
            const htmlMatch = /```html\s*([\s\S]*?)```|HTML:?\s*([\s\S]*?)(?=CSS:?|JavaScript:?|```css|```js|$)/i.exec(response);
            const cssMatch = /```css\s*([\s\S]*?)```|CSS:?\s*([\s\S]*?)(?=HTML:?|JavaScript:?|```html|```js|$)/i.exec(response);
            const jsMatch = /```(?:js|javascript)\s*([\s\S]*?)```|JavaScript:?\s*([\s\S]*?)(?=HTML:?|CSS:?|```html|```css|$)/i.exec(response);
            
            if (htmlMatch) {
                const htmlCode = cleanGeneratedCode(htmlMatch[1] || htmlMatch[2] || "", "HTML");
                if (htmlCode.trim().length > 0) {
                    htmlEditor.value = htmlCode;
                    logMessage(logElement, "HTML code enhanced successfully", 'success');
                }
            }
            
            if (cssMatch) {
                const cssCode = cleanGeneratedCode(cssMatch[1] || cssMatch[2] || "", "CSS");
                if (cssCode.trim().length > 0) {
                    cssEditor.value = cssCode;
                    logMessage(logElement, "CSS code enhanced successfully", 'success');
                }
            }
            
            if (jsMatch) {
                const jsCode = cleanGeneratedCode(jsMatch[1] || jsMatch[2] || "", "JavaScript");
                if (jsCode.trim().length > 0) {
                    jsEditor.value = jsCode;
                    logMessage(logElement, "JavaScript code enhanced successfully", 'success');
                }
            }
            
            logMessage(logElement, "Integration enhancement complete", 'success');
        } catch (error) {
            logMessage(logElement, `Error enhancing integration: ${error.message}`, 'error');
        }
    }

    // Function for final polish and bug fixing
    async function finalPolish(htmlEditor, cssEditor, jsEditor, logElement) {
        logMessage(logElement, "Performing final polish and bug fixing...", 'info');
        
        try {
            const prompt = `Perform a final polish on this web-based OS simulation code.
Focus on:
1. Bug fixes for any remaining issues
2. Performance optimization
3. Code readability and organization
4. Browser compatibility
5. Ensuring a professional look and feel

HTML:
${htmlEditor.value}

CSS:
${cssEditor.value}

JavaScript:
${jsEditor.value}

Make targeted improvements without changing the core functionality. Return all three enhanced components.`;

            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: "You are an expert in web application polishing and optimization. Make final improvements to ensure the code is robust, efficient, and professional."
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            });
            
            // Parse the response to separate HTML, CSS, and JS
            const response = completion.content;
            
            // Try to extract components using pattern matching
            const htmlMatch = /```html\s*([\s\S]*?)```|HTML:?\s*([\s\S]*?)(?=CSS:?|JavaScript:?|```css|```js|$)/i.exec(response);
            const cssMatch = /```css\s*([\s\S]*?)```|CSS:?\s*([\s\S]*?)(?=HTML:?|JavaScript:?|```html|```js|$)/i.exec(response);
            const jsMatch = /```(?:js|javascript)\s*([\s\S]*?)```|JavaScript:?\s*([\s\S]*?)(?=HTML:?|CSS:?|```html|```css|$)/i.exec(response);
            
            if (htmlMatch) {
                const htmlCode = cleanGeneratedCode(htmlMatch[1] || htmlMatch[2] || "", "HTML");
                if (htmlCode.trim().length > 0) {
                    htmlEditor.value = htmlCode;
                }
            }
            
            if (cssMatch) {
                const cssCode = cleanGeneratedCode(cssMatch[1] || cssMatch[2] || "", "CSS");
                if (cssCode.trim().length > 0) {
                    cssEditor.value = cssCode;
                }
            }
            
            if (jsMatch) {
                const jsCode = cleanGeneratedCode(jsMatch[1] || jsMatch[2] || "", "JavaScript");
                if (jsCode.trim().length > 0) {
                    jsEditor.value = jsCode;
                }
            }
            
            logMessage(logElement, "Final polish complete - OS code is ready to run!", 'success');
        } catch (error) {
            logMessage(logElement, `Error during final polish: ${error.message}`, 'error');
        }
    }

    // Function to validate all components at once
    async function validateAllComponents(htmlEditor, cssEditor, jsEditor, logElement) {
        try {
            // Validate HTML
            const htmlIssues = validateHTML(htmlEditor.value, document.querySelector('#html-panel .validation-marker'));
            
            // Validate CSS
            const cssIssues = validateCSS(cssEditor.value, document.querySelector('#css-panel .validation-marker'));
            
            // Validate JavaScript
            const jsIssues = validateJS(jsEditor.value, document.querySelector('#js-panel .validation-marker'));
            
            // If there are issues, log them
            const totalIssues = htmlIssues.length + cssIssues.length + jsIssues.length;
            if (totalIssues > 0) {
                logMessage(logElement, `Validation found ${totalIssues} total issues across components.`, 'warning');
                
                if (htmlIssues.length > 0) {
                    logMessage(logElement, `HTML issues: ${htmlIssues.length}`, 'warning');
                }
                
                if (cssIssues.length > 0) {
                    logMessage(logElement, `CSS issues: ${cssIssues.length}`, 'warning');
                }
                
                if (jsIssues.length > 0) {
                    logMessage(logElement, `JavaScript issues: ${jsIssues.length}`, 'warning');
                }
                
                return false;
            } else {
                logMessage(logElement, "All components validated successfully!", 'success');
                return true;
            }
        } catch (error) {
            logMessage(logElement, `Error during validation: ${error.message}`, 'error');
            return false;
        }
    }
}); 
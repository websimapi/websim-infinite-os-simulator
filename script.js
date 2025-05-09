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
        zIndex: 100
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

    function initVM(windowElement) {
        const contentElement = windowElement.querySelector('.window-content');
        const template = document.getElementById('vm-template');
        const vmElement = template.content.cloneNode(true);
        contentElement.appendChild(vmElement);
        
        const osDescription = contentElement.querySelector('.os-description');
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
        
        // Default values
        htmlEditor.value = '<!DOCTYPE html>\n<html>\n<head>\n  <title>Virtual OS</title>\n</head>\n<body>\n  <h1>Virtual OS</h1>\n  <p>Enter your OS description and click Generate to create a new OS!</p>\n</body>\n</html>';
        cssEditor.value = 'body {\n  font-family: Arial, sans-serif;\n  background-color: #f0f0f0;\n  margin: 0;\n  padding: 20px;\n}\n\nh1 {\n  color: #333;\n}';
        jsEditor.value = '// JavaScript for the Virtual OS\n\ndocument.addEventListener("DOMContentLoaded", function() {\n  console.log("Virtual OS loaded!");\n});';
        
        // Tab switching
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
            const description = osDescription.value.trim();
            if (!description) {
                logMessage(logContent, 'Please enter an OS description.', 'error');
                return;
            }
            
            logMessage(logContent, 'Generating OS based on description...', 'info');
            
            try {
                await generateOS(description, htmlEditor, cssEditor, jsEditor, logContent);
            } catch (error) {
                logMessage(logContent, `Error generating OS: ${error.message}`, 'error');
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

    // Function to generate OS using LLM
    async function generateOS(description, htmlEditor, cssEditor, jsEditor, logElement) {
        const maxRetries = 3;
        
        // Generate HTML
        await generateOSComponent(
            description,
            'HTML',
            htmlEditor,
            "Generate the HTML code for an operating system web simulation based on the following description. Include only the HTML part, without <html>, <head>, or <body> tags. Just the content that goes inside the <body>.",
            logElement,
            maxRetries
        );

        // Generate CSS
        await generateOSComponent(
            description,
            'CSS',
            cssEditor,
            "Generate the CSS code for an operating system web simulation based on the following description. Include only the CSS part, without any HTML or JS.",
            logElement,
            maxRetries
        );

        // Generate JS
        await generateOSComponent(
            description,
            'JavaScript',
            jsEditor,
            "Generate the JavaScript code for an operating system web simulation based on the following description. Include only the JavaScript part, without any HTML or CSS.",
            logElement,
            maxRetries
        );

        // Validate the generated code
        await validateGeneratedCode(htmlEditor.value, cssEditor.value, jsEditor.value, logElement);
    }

    // Function to generate a specific OS component (HTML, CSS, JS)
    async function generateOSComponent(description, componentType, editor, promptPrefix, logElement, maxRetries) {
        let retry = 0;
        let success = false;
        
        logMessage(logElement, `Generating ${componentType} code...`, 'info');
        
        while (retry < maxRetries && !success) {
            try {
                const prompt = `${promptPrefix}
                
Description of the OS to generate:
${description}

${retry > 0 ? 'Previous attempt had issues. Please improve the code.' : ''}

Generate clean, well-structured ${componentType} code. Do not include markdown code block markers like \`\`\` or \`\`\`${componentType.toLowerCase()}.`;

                // Use the LLM to generate code
                const completion = await websim.chat.completions.create({
                    messages: [
                        {
                            role: "system",
                            content: `You are an expert in web development specializing in creating interactive OS simulations in the browser. You write clean, well-structured, and functional code. Always respond with raw code only, without any markdown formatting or code block markers like \`\`\`.`
                        },
                        {
                            role: "user",
                            content: prompt
                        }
                    ]
                });

                // Get the generated code and remove any markdown code block markers
                let generatedCode = completion.content.trim();
                
                // Remove markdown code block markers if present
                generatedCode = removeCodeBlockMarkers(generatedCode, componentType);
                
                // Update the editor with the cleaned generated code
                editor.value = generatedCode;
                
                logMessage(logElement, `${componentType} code generated successfully!`, 'success');
                success = true;
            } catch (error) {
                retry++;
                logMessage(logElement, `Error generating ${componentType} code (attempt ${retry}/${maxRetries}): ${error.message}`, 'error');
                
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

    // Function to fix code errors using LLM
    async function fixCodeErrors(componentType, code, errorMessage, logElement) {
        logMessage(logElement, `Attempting to fix ${componentType} errors...`, 'info');
        
        try {
            const prompt = `Fix the following ${componentType} code that has this error: "${errorMessage}".

Code to fix:
${code}

Please provide only the fixed code without any explanations or code block markers.`;

            // Use the LLM to fix the code
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are an expert in debugging and fixing web development code. Fix the provided code without changing its core functionality. Respond with raw code only, no markdown formatting or code block markers.`
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            });

            // Remove any code block markers from the fixed code
            let fixedCode = completion.content.trim();
            fixedCode = removeCodeBlockMarkers(fixedCode, componentType);

            logMessage(logElement, `Fixed ${componentType} code generated. Please review and run the OS.`, 'success');
            return fixedCode;
        } catch (error) {
            logMessage(logElement, `Error fixing ${componentType} code: ${error.message}`, 'error');
            return code; // Return the original code if fixing fails
        }
    }

    // Function to validate the generated code
    async function validateGeneratedCode(html, css, js, logElement) {
        logMessage(logElement, "Validating generated code...", 'info');
        
        try {
            // Basic syntax validation
            // For JS, try parsing it
            try {
                new Function(js);
                logMessage(logElement, "JavaScript syntax is valid.", 'success');
            } catch (error) {
                logMessage(logElement, `JavaScript syntax error: ${error.message}`, 'error');
                
                // Try to fix JS errors using LLM
                const fixedJs = await fixCodeErrors('JavaScript', js, error.message, logElement);
                // Update the JS editor with the fixed code
                const jsEditor = document.querySelector('.js-editor');
                if (jsEditor) {
                    jsEditor.value = fixedJs;
                }
            }
            
            // For HTML and CSS, we'd need a more complex validator
            // Here we're just checking for obvious issues
            if (html.includes('<html') || html.includes('<!DOCTYPE') || html.includes('<head')) {
                logMessage(logElement, "Warning: HTML contains document structure tags that should not be included.", 'warning');
            } else {
                logMessage(logElement, "HTML structure looks good.", 'success');
            }
            
            logMessage(logElement, "Code validation complete. Use the Run OS button to test the generated OS.", 'success');
        } catch (error) {
            logMessage(logElement, `Error validating code: ${error.message}`, 'error');
        }
    }
});
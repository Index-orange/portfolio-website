        let scene, camera, renderer, nodes = [], edges = [], nodeObjects = [], edgeObjects = [];
        let mouseX = 0, mouseY = 0;

        function init() {
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x000000);

            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 0, 15); 
            camera.lookAt(0, 0, 0); 

            renderer = new THREE.WebGLRenderer({ antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            document.getElementById('container').appendChild(renderer.domElement);
            
            generateNetwork();
            createNetworkVisualization();
            setupControls();
            setupPortfolioUI();
            animate();
            updateLoadingProgress();
        }

        function updateLoadingProgress() {
            const loadingOverlay = document.getElementById('loadingOverlay');
            const loadingProgress = document.getElementById('loadingProgress');
            const instructions = document.getElementById('instructions');
            
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) progress = 100;
                
                loadingProgress.style.width = progress + '%';
                
                if (progress >= 100) {
                    clearInterval(progressInterval);
                    
                    setTimeout(() => {
                        loadingOverlay.classList.add('hidden');
                        
                        setTimeout(() => {
                            instructions.classList.add('visible');

                            setTimeout(() => {
                                instructions.classList.remove('visible');
                                instructions.classList.add('hidden');
                            }, 4000);
                        }, 1000);
                    }, 500);
                }
            }, 200);
        }

        function generateNetwork() {
            const nodeCount = 400;
            const maxConnections = 15;

            for (let i = 0; i < nodeCount; i++) {
                let x, y, z;
                const distributionType = Math.random();
                
                if (distributionType < 0.3) {
                    x = (Math.random() - 0.5) * 120 + (Math.random() - 0.5) * 40;
                    y = (Math.random() - 0.5) * 120 + (Math.random() - 0.5) * 40;
                    z = (Math.random() - 0.5) * 80 + (Math.random() - 0.5) * 30;
                } else if (distributionType < 0.5) {
                    const angle = Math.random() * Math.PI * 8;
                    const radius = Math.random() * 60 + 20;
                    const noise = (Math.random() - 0.5) * 25;
                    x = Math.cos(angle) * radius + noise + (Math.random() - 0.5) * 15;
                    y = Math.sin(angle) * radius + noise + (Math.random() - 0.5) * 15;
                    z = (Math.random() - 0.5) * 100 + Math.sin(angle * 3) * 20;
                } else if (distributionType < 0.7) {
                    const clusterX = (Math.random() - 0.5) * 80;
                    const clusterY = (Math.random() - 0.5) * 80;
                    const clusterZ = (Math.random() - 0.5) * 60;
                    const scatter = Math.random() * 35;
                    const angle = Math.random() * Math.PI * 2;
                    x = clusterX + Math.cos(angle) * scatter + (Math.random() - 0.5) * 20;
                    y = clusterY + Math.sin(angle) * scatter + (Math.random() - 0.5) * 20;
                    z = clusterZ + (Math.random() - 0.5) * 40;
                } else {
                    const extremeDistance = 80 + Math.random() * 60;
                    const angle1 = Math.random() * Math.PI * 2;
                    const angle2 = (Math.random() - 0.5) * Math.PI;
                    x = Math.cos(angle1) * Math.cos(angle2) * extremeDistance;
                    y = Math.sin(angle1) * Math.cos(angle2) * extremeDistance;
                    z = Math.sin(angle2) * extremeDistance;
                    x += (Math.random() - 0.5) * 30;
                    y += (Math.random() - 0.5) * 30;
                    z += (Math.random() - 0.5) * 30;
                }

                nodes.push({
                    id: i,
                    x: x,
                    y: y,
                    z: z,
                    connections: []
                });
            }

            for (let i = 0; i < nodes.length; i++) {
                const node = nodes[i];
                const distances = [];

                for (let j = 0; j < nodes.length; j++) {
                    if (i !== j) {
                        const dx = node.x - nodes[j].x;
                        const dy = node.y - nodes[j].y;
                        const dz = node.z - nodes[j].z;
                        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                        distances.push({ index: j, distance: distance });
                    }
                }

                distances.sort((a, b) => a.distance - b.distance);
                const connectionCount = Math.min(
                    Math.floor(Math.random() * maxConnections) + 1,
                    distances.length
                );

                for (let k = 0; k < connectionCount; k++) {
                    let targetIndex;
                    if (Math.random() < 0.4) {
                        targetIndex = distances[Math.min(k, distances.length - 1)].index;
                    } else if (Math.random() < 0.7) {
                        const mediumRange = Math.min(distances.length, 50);
                        targetIndex = distances[Math.floor(Math.random() * mediumRange)].index;
                    } else {
                        targetIndex = distances[Math.floor(Math.random() * distances.length)].index;
                    }
                    
                    if (!node.connections.includes(targetIndex) && 
                        !nodes[targetIndex].connections.includes(i) &&
                        node.connections.length < maxConnections) {
                        node.connections.push(targetIndex);
                        nodes[targetIndex].connections.push(i);
                        
                        const edgeDistance = distances.find(d => d.index === targetIndex)?.distance || 0;
                        edges.push({
                            from: i,
                            to: targetIndex,
                            distance: edgeDistance
                        });
                    }
                }
            }
        }

        let animationStartTime = 0;
        let isAnimatingIn = true;
        const animationDuration = 4000; 

        function createNetworkVisualization() {
            const nodeGeometry = new THREE.SphereGeometry(0.12, 8, 6);
            const nodeMaterial = new THREE.MeshBasicMaterial({ 
                color: 0xF75049,
                transparent: true,
                opacity: 0 
            });

            nodes.forEach((node, index) => {
                const nodeMesh = new THREE.Mesh(nodeGeometry, nodeMaterial.clone());
                nodeMesh.position.set(node.x, node.y, node.z);
                
                const glowGeometry = new THREE.SphereGeometry(0.5, 8, 6);
                const glowMaterial = new THREE.MeshBasicMaterial({
                    color: 0xE0115F,
                    transparent: true,
                    opacity: 0 
                });
                const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
                glowMesh.position.copy(nodeMesh.position);
                
                scene.add(nodeMesh);
                scene.add(glowMesh);
                nodeObjects.push({ 
                    mesh: nodeMesh, 
                    glow: glowMesh, 
                    data: node,
                    animationDelay: Math.random() * 2000,
                    targetOpacity: 0.9,
                    targetGlowOpacity: 0.25
                });
            });

            edges.forEach((edge, index) => {
                const fromNode = nodes[edge.from];
                const toNode = nodes[edge.to];
                const maxDistance = 80;
                const baseOpacity = Math.max(0.1, 1 - (edge.distance / maxDistance));

                const lineGeometry = new THREE.BufferGeometry();
                const positions = new Float32Array([
                    fromNode.x, fromNode.y, fromNode.z,
                    toNode.x, toNode.y, toNode.z
                ]);
                lineGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

                const lineMaterial = new THREE.LineBasicMaterial({ 
                    color: 0x5EF6FF,
                    transparent: true,
                    opacity: 0 
                });

                const line = new THREE.Line(lineGeometry, lineMaterial);
                scene.add(line);

                const glowMaterial = new THREE.LineBasicMaterial({ 
                    color: 0x5EF6FF,
                    transparent: true,
                    opacity: 0,
                    linewidth: 2
                });

                const glowLine = new THREE.Line(lineGeometry.clone(), glowMaterial);
                scene.add(glowLine);

                edgeObjects.push({ 
                    line: line, 
                    glow: glowLine, 
                    data: edge, 
                    baseOpacity: baseOpacity,
                    animationDelay: Math.random() * 3000, 
                    targetOpacity: baseOpacity * 0.5,
                    targetGlowOpacity: baseOpacity * 0.1
                });
            });

            animationStartTime = Date.now();
        }

        function setupPortfolioUI() {
            const navItems = document.querySelectorAll('.nav-item');
            const portfolioPanel = document.getElementById('portfolioPanel');
            const contactPanel = document.getElementById('contactPanel');
            const panelContent = document.getElementById('panelContent');

            navItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const panel = e.target.getAttribute('data-panel');
                    
                    navItems.forEach(nav => nav.classList.remove('active'));
                    e.target.classList.add('active');
                    
                    if (panel === 'contact') {
                        portfolioPanel.classList.remove('active');
                        contactPanel.classList.add('active');
                    } else {
                        contactPanel.classList.remove('active');
                        portfolioPanel.classList.add('active');

                        const data = portfolioData[panel];
                        if (data) {
                            document.querySelector('.panel-title').textContent = data.title;
                            panelContent.innerHTML = data.content;
                        }
                    }
                });
            });

            portfolioPanel.classList.add('active');
        }

        function setupControls() {
            let isDragging = false;
            let previousMousePosition = { x: 0, y: 0 };

            renderer.domElement.addEventListener('mousemove', (event) => {
                if (isDragging) {
                    const deltaMove = {
                        x: event.offsetX - previousMousePosition.x,
                        y: event.offsetY - previousMousePosition.y
                    };

                    const rotationSpeed = 0.005;
                    scene.rotation.y += deltaMove.x * rotationSpeed;
                    scene.rotation.x += deltaMove.y * rotationSpeed;
                }

                previousMousePosition = { x: event.offsetX, y: event.offsetY };
            });

            renderer.domElement.addEventListener('mousedown', (event) => {
                isDragging = true;
            });

            renderer.domElement.addEventListener('mouseup', (event) => {
                isDragging = false;
            });

            renderer.domElement.addEventListener('wheel', (event) => {
                event.preventDefault();
                const zoomSpeed = 0.1;
                if (event.deltaY > 0) {
                    camera.position.multiplyScalar(1 + zoomSpeed);
                } else {
                    camera.position.multiplyScalar(1 - zoomSpeed);
                }
            });
        }

        function animate() {
            requestAnimationFrame(animate);

            const currentTime = Date.now();
            const elapsedTime = currentTime - animationStartTime;
            const time = currentTime * 0.002;

            if (isAnimatingIn && elapsedTime < animationDuration) {
                const progress = elapsedTime / animationDuration;
                
                nodeObjects.forEach((nodeObj, index) => {
                    const nodeStartTime = nodeObj.animationDelay;
                    const nodeProgress = Math.max(0, (elapsedTime - nodeStartTime) / 1000);
                    
                    if (nodeProgress > 0 && nodeProgress < 1) {
                        const flickerIntensity = Math.sin(nodeProgress * Math.PI * 20) * 0.5 + 0.5;
                        const fadeIn = Math.min(1, nodeProgress * 2);
                        const finalFlicker = nodeProgress > 0.8 ? 1 : flickerIntensity;
                        
                        nodeObj.mesh.material.opacity = fadeIn * finalFlicker * nodeObj.targetOpacity;
                        nodeObj.glow.material.opacity = fadeIn * finalFlicker * nodeObj.targetGlowOpacity;
                        
                        const scaleFlicker = 0.8 + (finalFlicker * 0.4);
                        nodeObj.mesh.scale.set(scaleFlicker, scaleFlicker, scaleFlicker);
                        nodeObj.glow.scale.set(scaleFlicker * 2, scaleFlicker * 2, scaleFlicker * 2);
                    } else if (nodeProgress >= 1) {
                        nodeObj.mesh.material.opacity = nodeObj.targetOpacity;
                        nodeObj.glow.material.opacity = nodeObj.targetGlowOpacity;
                        nodeObj.mesh.scale.set(1, 1, 1);
                        nodeObj.glow.scale.set(1, 1, 1);
                    }
                });

                edgeObjects.forEach((edgeObj, index) => {
                    const edgeStartTime = edgeObj.animationDelay;
                    const edgeProgress = Math.max(0, (elapsedTime - edgeStartTime) / 800);
                    
                    if (edgeProgress > 0 && edgeProgress < 1) {
                        const lightning = Math.random() < 0.3 ? Math.random() : 0;
                        const fadeIn = Math.min(1, edgeProgress * 3);
                        const finalIntensity = edgeProgress > 0.7 ? 1 : (Math.sin(edgeProgress * Math.PI * 15) * 0.5 + 0.5);
                        
                        const intensity = fadeIn * (finalIntensity + lightning);
                        edgeObj.line.material.opacity = intensity * edgeObj.targetOpacity;
                        edgeObj.glow.material.opacity = intensity * edgeObj.targetGlowOpacity;
                    } else if (edgeProgress >= 1) {
                        edgeObj.line.material.opacity = edgeObj.targetOpacity;
                        edgeObj.glow.material.opacity = edgeObj.targetGlowOpacity;
                    }
                });

                scene.rotation.y += 0.0003;
            } else {
                if (isAnimatingIn) {
                    isAnimatingIn = false;
                    console.log("Network fully activated!");
                }

                scene.rotation.y += 0.0008;
                nodeObjects.forEach((nodeObj, index) => {
                    const pulseFactor = 0.7 + 0.4 * Math.sin(time + index * 0.15);
                    nodeObj.mesh.material.opacity = pulseFactor * nodeObj.targetOpacity;
                    nodeObj.glow.material.opacity = pulseFactor * nodeObj.targetGlowOpacity;
                    
                    const scale = 0.7 + 0.3 * Math.sin(time * 1.8 + index * 0.25);
                    nodeObj.glow.scale.set(scale, scale, scale);
                });

                edgeObjects.forEach((edgeObj, index) => {
                    const pulseFactor = 0.4 + 0.4 * Math.sin(time * 1.2 + index * 0.08);
                    edgeObj.line.material.opacity = pulseFactor * edgeObj.targetOpacity;
                    edgeObj.glow.material.opacity = pulseFactor * edgeObj.targetGlowOpacity;
                });
            }

            renderer.render(scene, camera);
        }



        
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        init();
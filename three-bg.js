// Initialize Three.js Scene for 3D Background Bag (Hybrid Loader with CORS Fallback)
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('three-bg-canvas');
    if (!canvas) return;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 10;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    // 4. Create the 3D Bag Mesh Group (pivot for rotation)
    const bagGroup = new THREE.Group();
    scene.add(bagGroup);

    // Dynamic sizing and positioning
    function adjustBagPosition() {
        if (window.innerWidth > 991) {
            bagGroup.position.set(3.4, -0.2, 0);
            bagGroup.scale.set(1.2, 1.2, 1.2);
        } else {
            bagGroup.position.set(0, -1.8, -2);
            bagGroup.scale.set(0.75, 0.75, 0.75);
        }
    }
    adjustBagPosition();

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(6, 8, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffeedd, 0.6); // warm bounce
    dirLight2.position.set(-6, 2, -2);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 0.8, 15);
    pointLight.position.set(0, 3, 5);
    scene.add(pointLight);

    // --- Loading Strategy ---
    const isLocalFile = window.location.protocol === 'file:';

    if (isLocalFile) {
        // Fallback: Build programmatic 3D bag due to browser CORS restriction on file://
        console.warn("Mio Store: Tarayıcı CORS güvenlik politikası, file:// (çift tıklama) modunda harici 3D model (.glb) yüklemeyi engeller. Yedek 3D çanta yükleniyor. Gerçek 3D modelinizi görmek için yerel sunucu (VSCode Live Server gibi) kullanın.");
        createProgrammaticBag();
    } else {
        // Load the external GLB model
        loadGLBModel();
    }

    // A. Loader for external GLB model
    function loadGLBModel() {
        const loader = new THREE.GLTFLoader();
        loader.load('bag-model.glb', (gltf) => {
            const model = gltf.scene;
            
            // Auto-center and auto-scale
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            model.position.x += (model.position.x - center.x);
            model.position.y += (model.position.y - center.y);
            model.position.z += (model.position.z - center.z);
            
            const maxDim = Math.max(size.x, size.y, size.z);
            if (maxDim > 0) {
                const scaleFactor = 3.8 / maxDim;
                model.scale.set(scaleFactor, scaleFactor, scaleFactor);
            }

            model.traverse((node) => {
                if (node.isMesh) {
                    node.castShadow = true;
                    node.receiveShadow = true;
                    if (node.material) {
                        node.material.needsUpdate = true;
                    }
                }
            });

            bagGroup.add(model);
            adjustBagPosition();
        }, undefined, (error) => {
            console.error("3D model yükleme hatası:", error);
            // If server fails or file is not found, fallback to programmatic model
            createProgrammaticBag();
        });
    }

    // B. Builder for programmatic fallback model
    function createProgrammaticBag() {
        const leatherMaterial = new THREE.MeshStandardMaterial({
            color: 0x9c6644,
            roughness: 0.55,
            metalness: 0.15
        });

        const goldMaterial = new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            roughness: 0.18,
            metalness: 0.85
        });

        const strapMaterial = new THREE.MeshStandardMaterial({
            color: 0x2b2b2b,
            roughness: 0.5,
            metalness: 0.1
        });

        // Body
        const bodyGeom = new THREE.BoxGeometry(3.0, 2.2, 1.3, 8, 8, 8);
        const pos = bodyGeom.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            let y = pos.getY(i);
            if (y < 0) {
                pos.setX(i, pos.getX(i) * 1.15);
                pos.setZ(i, pos.getZ(i) * 1.1);
            } else {
                pos.setX(i, pos.getX(i) * 0.9);
                pos.setZ(i, pos.getZ(i) * 0.9);
            }
        }
        bodyGeom.computeVertexNormals();
        const bodyMesh = new THREE.Mesh(bodyGeom, leatherMaterial);
        bodyMesh.position.y = -0.4;
        bagGroup.add(bodyMesh);

        // Flap
        const flapGeom = new THREE.BoxGeometry(2.8, 1.1, 0.15);
        const flapMesh = new THREE.Mesh(flapGeom, leatherMaterial);
        flapMesh.position.set(0, 0.25, 0.58);
        flapMesh.rotation.x = 0.08;
        bagGroup.add(flapMesh);

        // Clasp
        const lockGeom = new THREE.BoxGeometry(0.35, 0.35, 0.12);
        const lockMesh = new THREE.Mesh(lockGeom, goldMaterial);
        lockMesh.position.set(0, -0.22, 0.68);
        bagGroup.add(lockMesh);

        const ringGeom = new THREE.TorusGeometry(0.12, 0.04, 8, 24);
        const ringMesh = new THREE.Mesh(ringGeom, goldMaterial);
        ringMesh.position.set(0, -0.22, 0.74);
        bagGroup.add(ringMesh);

        // Strap
        const strapGeom = new THREE.TorusGeometry(0.75, 0.1, 16, 48, Math.PI);
        const strapMesh = new THREE.Mesh(strapGeom, strapMaterial);
        strapMesh.position.set(0, 0.7, 0);
        bagGroup.add(strapMesh);

        // Loops
        const loopGeom = new THREE.TorusGeometry(0.16, 0.04, 8, 24);
        const leftLoop = new THREE.Mesh(loopGeom, goldMaterial);
        leftLoop.position.set(-0.7, 0.7, 0);
        leftLoop.rotation.y = Math.PI / 2;
        bagGroup.add(leftLoop);

        const rightLoop = leftLoop.clone();
        rightLoop.position.set(0.7, 0.7, 0);
        bagGroup.add(rightLoop);
    }

    // 6. Interaction State
    let targetRotationX = 0.15;
    let targetRotationY = -0.4;
    let mouseX = 0;
    let mouseY = 0;

    // Scroll listener: rotates 3D bag on y and x axis
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        targetRotationY = -0.4 + scrollY * 0.0035;
        targetRotationX = 0.15 + scrollY * 0.0009;
        
        const baseOffset = window.innerWidth > 991 ? -0.2 : -1.8;
        bagGroup.position.y = baseOffset + Math.sin(scrollY * 0.0022) * 0.15;
    });

    // Mouse movement listener
    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        adjustBagPosition();
    });

    // 7. Animation loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        
        const currentRotY = targetRotationY + mouseX * 0.4;
        const currentRotX = targetRotationX + mouseY * 0.25;
        
        bagGroup.rotation.y += (currentRotY - bagGroup.rotation.y) * 0.06;
        bagGroup.rotation.x += (currentRotX - bagGroup.rotation.x) * 0.06;
        
        const elapsed = clock.getElapsedTime();
        bagGroup.rotation.z = Math.sin(elapsed * 0.5) * 0.03;
        
        renderer.render(scene, camera);
    }
    animate();
});

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface Character3DProps {
    onLoaded?: () => void;
}

// CONFIGURATION: Animation Behavior
const ANIMATION_CONFIG: { [key: string]: { freezeOnStop: boolean, loop: boolean } } = {
    'idle': { freezeOnStop: false, loop: true },
    'idle (2)': { freezeOnStop: false, loop: true },
    'idle (3)': { freezeOnStop: false, loop: true },
    'idle (4)': { freezeOnStop: false, loop: true },
    'idle (5)': { freezeOnStop: false, loop: true },
    'walking': { freezeOnStop: true, loop: true },
    'left turn': { freezeOnStop: true, loop: true },
    'right turn': { freezeOnStop: true, loop: true },
    'running': { freezeOnStop: true, loop: true },
    'run to stop': { freezeOnStop: false, loop: false },
    'crouched sneaking left': { freezeOnStop: true, loop: true },
    'crouched sneaking right': { freezeOnStop: true, loop: true },
    'left cover sneak': { freezeOnStop: true, loop: true },
    'right cover sneak': { freezeOnStop: true, loop: true },
    'stand to cover': { freezeOnStop: false, loop: false },
    'stand to cover (2)': { freezeOnStop: false, loop: false },
    'cover to stand': { freezeOnStop: false, loop: false },
    'cover to stand (2)': { freezeOnStop: false, loop: false },
    'jumping up': { freezeOnStop: false, loop: false },
    'jump_idle': { freezeOnStop: false, loop: true },
    'falling idle': { freezeOnStop: false, loop: true },
    'falling to roll': { freezeOnStop: false, loop: false },
    'hard landing': { freezeOnStop: false, loop: false }
};

const ANIMATION_SEQUENCE = [
    'idle', 'idle (2)', 'idle (3)', 'idle (4)', 'idle (5)',
    'walking', 'left turn', 'right turn', 'running', 'run to stop',
    'crouched sneaking left', 'crouched sneaking right',
    'left cover sneak', 'right cover sneak',
    'stand to cover', 'stand to cover (2)', 'cover to stand', 'cover to stand (2)',
    'jumping up', 'jump_idle', 'falling idle', 'falling to roll', 'hard landing',
    'idle'
];

const Character3D: React.FC<Character3DProps> = ({ onLoaded }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const [ctrlHeld, setCtrlHeld] = useState(false);

    useEffect(() => {
        if (!mountRef.current) return;

        // Cleanup previous
        while (mountRef.current.firstChild) {
            mountRef.current.removeChild(mountRef.current.firstChild);
        }

        // --- SCENE SETUP ---
        const width = window.innerWidth;
        const height = window.innerHeight;
        const scene = new THREE.Scene();

        // Clean white/light gray gradient background
        scene.background = new THREE.Color(0xfafafa);
        scene.fog = new THREE.Fog(0xfafafa, 15, 50);

        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
        camera.position.set(0, 2, 10);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        mountRef.current.appendChild(renderer.domElement);

        // --- LIGHTING: Soft Studio Setup ---
        const ambient = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
        keyLight.position.set(5, 8, 5);
        keyLight.castShadow = true;
        keyLight.shadow.bias = -0.0001;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.camera.left = -10;
        keyLight.shadow.camera.right = 10;
        keyLight.shadow.camera.top = 10;
        keyLight.shadow.camera.bottom = -10;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xe8e0ff, 0.6);
        fillLight.position.set(-5, 4, 3);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xfff0e8, 0.8);
        rimLight.position.set(0, 5, -8);
        scene.add(rimLight);

        // --- CAMERA CONTROLS ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.enableZoom = false;
        controls.enablePan = true;
        controls.minPolarAngle = Math.PI / 4;
        controls.maxPolarAngle = Math.PI / 2 - 0.05;
        controls.target.set(0, 1.5, 0);
        controls.mouseButtons = {
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN
        };

        const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Control') { controls.enableZoom = true; setCtrlHeld(true); } };
        const handleKeyUp = (e: KeyboardEvent) => { if (e.key === 'Control') { controls.enableZoom = false; setCtrlHeld(false); } };
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        // --- ENVIRONMENT: Clean Studio Floor ---
        const floorSize = 60;
        const floorCanvas = document.createElement('canvas');
        floorCanvas.width = 512;
        floorCanvas.height = 512;
        const floorCtx = floorCanvas.getContext('2d')!;
        const gradient = floorCtx.createRadialGradient(256, 256, 0, 256, 256, 300);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.5, '#f8f8f8');
        gradient.addColorStop(1, '#e8e8e8');
        floorCtx.fillStyle = gradient;
        floorCtx.fillRect(0, 0, 512, 512);

        const floorTexture = new THREE.CanvasTexture(floorCanvas);
        const floorGeo = new THREE.PlaneGeometry(floorSize, floorSize);
        const floorMat = new THREE.MeshStandardMaterial({
            map: floorTexture,
            roughness: 0.8,
            metalness: 0.0
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = 0;
        floor.receiveShadow = true;
        scene.add(floor);

        const shadowPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(30, 30),
            new THREE.ShadowMaterial({ opacity: 0.15 })
        );
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = 0.01;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        // --- AMBIENT PARTICLES ---
        const particleCount = 100;
        const particlePositions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            particlePositions[i * 3] = (Math.random() - 0.5) * 20;
            particlePositions[i * 3 + 1] = Math.random() * 8;
            particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        const particleMaterial = new THREE.PointsMaterial({
            color: 0xcccccc,
            size: 0.03,
            transparent: true,
            opacity: 0.6,
            sizeAttenuation: true
        });
        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);

        // --- CHARACTER LOADING ---
        const loader = new FBXLoader();
        let mixer: THREE.AnimationMixer | null = null;
        let actions: { [key: string]: THREE.AnimationAction } = {};
        let currentAction = 'idle';
        let characterGroup: THREE.Group | null = null;
        let characterMeshes: THREE.Mesh[] = [];

        // Material colors
        const startColor = new THREE.Color(0xff1493);
        const startEmissive = new THREE.Color(0x330011);
        const startSheen = new THREE.Color(0xffaadd);
        const endColor = new THREE.Color(0xc8b8a8);
        const endEmissive = new THREE.Color(0x000000);
        const endSheen = new THREE.Color(0xe8ddd0);

        const startProps = { roughness: 0.15, metalness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.05, sheen: 1.0 };
        const endProps = { roughness: 0.65, metalness: 0.0, clearcoat: 0.05, clearcoatRoughness: 0.5, sheen: 0.2 };

        const updateMaterialProgress = (progress: number) => {
            characterMeshes.forEach(mesh => {
                const mat = mesh.material as THREE.MeshPhysicalMaterial;
                if (!mat || !mat.isMeshPhysicalMaterial) return;
                const t = progress;
                mat.color.copy(startColor).lerp(endColor, t);
                mat.emissive.copy(startEmissive).lerp(endEmissive, t);
                (mat.sheenColor as THREE.Color).copy(startSheen).lerp(endSheen, t);
                mat.roughness = THREE.MathUtils.lerp(startProps.roughness, endProps.roughness, t);
                mat.metalness = THREE.MathUtils.lerp(startProps.metalness, endProps.metalness, t);
                mat.clearcoat = THREE.MathUtils.lerp(startProps.clearcoat, endProps.clearcoat, t);
                mat.clearcoatRoughness = THREE.MathUtils.lerp(startProps.clearcoatRoughness, endProps.clearcoatRoughness, t);
                mat.sheen = THREE.MathUtils.lerp(startProps.sheen, endProps.sheen, t);
                mat.needsUpdate = true;
            });
        };

        const loadAssets = async () => {
            try {
                const meshFbx = await loader.loadAsync('/character_mesh.fbx');
                const wrapper = new THREE.Group();
                wrapper.add(meshFbx);
                scene.add(wrapper);
                characterGroup = wrapper;

                meshFbx.traverse((child: any) => {
                    if (child.isMesh) {
                        const mat = new THREE.MeshPhysicalMaterial({
                            color: startColor.clone(),
                            emissive: startEmissive.clone(),
                            roughness: startProps.roughness,
                            metalness: startProps.metalness,
                            clearcoat: startProps.clearcoat,
                            clearcoatRoughness: startProps.clearcoatRoughness,
                            sheen: startProps.sheen,
                            sheenColor: startSheen.clone(),
                            side: THREE.DoubleSide
                        });
                        child.material = mat;
                        child.castShadow = true;
                        child.receiveShadow = true;
                        child.frustumCulled = false;
                        characterMeshes.push(child);
                    }
                });

                const boxRaw = new THREE.Box3().setFromObject(meshFbx);
                const sizeRaw = boxRaw.getSize(new THREE.Vector3());
                if (sizeRaw.z > sizeRaw.y * 1.5) { meshFbx.rotation.x = -Math.PI / 2; }
                wrapper.rotation.y = Math.PI / 12;

                const boxWorld = new THREE.Box3().setFromObject(wrapper);
                const sizeWorld = boxWorld.getSize(new THREE.Vector3());
                wrapper.scale.setScalar(3.5 / (sizeWorld.y || 1));
                wrapper.position.set(0, 0, 0);

                mixer = new THREE.AnimationMixer(meshFbx);

                const cleanUpFbx = (object: THREE.Group) => {
                    object.traverse((child: any) => {
                        if (child.isMesh) {
                            child.geometry.dispose();
                            if (child.material.isMaterial) child.material.dispose();
                        }
                    });
                };

                const loadClip = async (name: string) => {
                    let clip = null;
                    const variants = [`/${name}.fbx`, `/${name.replace(/ /g, '_')}.fbx`, `/${name.replace(/_/g, ' ')}.fbx`];
                    for (const path of variants) {
                        try {
                            const animFbx = await loader.loadAsync(path);
                            if (animFbx.animations.length) {
                                clip = animFbx.animations[0];
                                cleanUpFbx(animFbx);
                                break;
                            }
                        } catch (e) { }
                    }
                    if (clip) {
                        const action = mixer!.clipAction(clip);
                        const config = ANIMATION_CONFIG[name] || { freezeOnStop: false, loop: true };
                        action.setLoop(config.loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
                        action.clampWhenFinished = !config.loop;
                        actions[name] = action;
                    }
                };

                await Promise.all(ANIMATION_SEQUENCE.map(name => loadClip(name)));

                if (actions['idle']) actions['idle'].play();
                else if (Object.values(actions).length > 0) Object.values(actions)[0].play();

                if (onLoaded) onLoaded();

            } catch (e) { console.error(e); if (onLoaded) onLoaded(); }
        };

        loadAssets();

        let lastScrollTime = 0;
        let isScrolling = false;

        const fadeToAction = (name: string, duration: number) => {
            if (currentAction === name || !actions[name]) return;
            const prev = actions[currentAction];
            const next = actions[name];
            if (prev) prev.fadeOut(duration);
            next.reset().fadeIn(duration).play();
            currentAction = name;
        };

        const onScroll = () => {
            lastScrollTime = performance.now();
            if (!controls.enableZoom) {
                isScrolling = true;
                const y = window.scrollY;
                const h = window.innerHeight;
                const totalPageHeight = document.body.scrollHeight - h;
                const progress = Math.min(1, Math.max(0, y / totalPageHeight));
                const totalAnims = ANIMATION_SEQUENCE.length;
                const index = Math.min(totalAnims - 1, Math.floor(progress * totalAnims));
                const targetAnim = ANIMATION_SEQUENCE[index];
                fadeToAction(targetAnim, 0.55);
                updateMaterialProgress(progress);
                if (characterGroup) {
                    const targetRot = (index % 3 === 0) ? Math.PI / 8 : (index % 3 === 1 ? -Math.PI / 16 : 0);
                    characterGroup.rotation.y = THREE.MathUtils.lerp(characterGroup.rotation.y, targetRot, 0.05);
                }
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });

        const clock = new THREE.Clock();
        const tick = () => {
            requestAnimationFrame(tick);
            const delta = Math.min(clock.getDelta(), 0.1);
            const elapsed = clock.getElapsedTime();

            if (performance.now() - lastScrollTime > 150) isScrolling = false;

            if (mixer) {
                const config = ANIMATION_CONFIG[currentAction] || { freezeOnStop: true };
                const targetTimeScale = config.freezeOnStop ? (isScrolling ? 1.0 : 0.0) : 1.0;
                mixer.timeScale = THREE.MathUtils.lerp(mixer.timeScale, targetTimeScale, 0.1);
                if (mixer.timeScale < 0.01) mixer.timeScale = 0;
                mixer.update(delta);
            }

            const positions = particleGeometry.attributes.position.array as Float32Array;
            for (let i = 0; i < particleCount; i++) {
                positions[i * 3 + 1] += Math.sin(elapsed + i) * 0.001;
            }
            particleGeometry.attributes.position.needsUpdate = true;

            controls.update();
            renderer.render(scene, camera);
        };
        tick();

        const handleResize = () => {
            if (!mountRef.current) return;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            renderer.dispose();
            floorGeo.dispose();
            floorMat.dispose();
            particleGeometry.dispose();
            particleMaterial.dispose();
            if (mountRef.current) mountRef.current.innerHTML = '';
        }

    }, []);

    return (
        <>
            <div ref={mountRef} className="fixed inset-0 z-0 w-full h-full pointer-events-auto" />
            <div className={`fixed bottom-8 left-8 z-50 flex items-center gap-4 px-6 py-4 rounded-2xl border transition-all duration-300 ${ctrlHeld ? 'bg-gray-800/80 border-white/30 backdrop-blur-xl shadow-lg' : 'bg-white/10 border-gray-200/50 backdrop-blur-md opacity-80 hover:opacity-100'}`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xs transition-all duration-150 border-b-4 ${ctrlHeld ? 'bg-white text-gray-800 border-gray-300 translate-y-1 shadow-none' : 'bg-gray-100 text-gray-500 border-gray-200 shadow-sm'}`}>
                    CTRL
                </div>
                <div className="flex flex-col">
                    <span className={`text-[10px] font-bold tracking-widest uppercase transition-colors ${ctrlHeld ? 'text-gray-300' : 'text-gray-400'}`}>
                        Camera Control
                    </span>
                    <span className={`text-xs font-bold tracking-wider transition-colors ${ctrlHeld ? 'text-white' : 'text-gray-600'}`}>
                        {ctrlHeld ? 'ZOOM ACTIVE' : 'HOLD TO ZOOM'}
                    </span>
                </div>
            </div>
        </>
    );
};

export default Character3D;

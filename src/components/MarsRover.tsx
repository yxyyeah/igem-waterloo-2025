/* eslint-disable @typescript-eslint/no-explicit-any */

import { useLoader } from "@react-three/fiber";
import { Mesh } from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export function MarsRover(props: any) {
  const gltf = useLoader(
    GLTFLoader,
    "https://static.igem.wiki/teams/5572/public/rover-processed.glb",
    (loader) => {
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/");
      loader.setDRACOLoader(dracoLoader);
    },
  );

  const { nodes, materials } = gltf;
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000 as Mesh).geometry}
        material={materials.wheels}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_1 as Mesh).geometry}
        material={materials.tex_02}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_2 as Mesh).geometry}
        material={materials.tex_01}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_3 as Mesh).geometry}
        material={materials.parts_AO}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_4 as Mesh).geometry}
        material={materials.tex_03}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_5 as Mesh).geometry}
        material={materials.tex_05}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_6 as Mesh).geometry}
        material={materials.tex_04}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_7 as Mesh).geometry}
        material={materials.tex_03a}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Cylinder000_8 as Mesh).geometry}
        material={materials.internals}
      />
    </group>
  );
}

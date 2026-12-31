# V8 asset provenance and license
All third-party visual assets used in this release are from Poly Haven (CC0).
Official license: https://polyhaven.com/license
Official asset archive API: https://github.com/Poly-Haven/Public-API/blob/master/ToS.md
Assets were downloaded December 30, 2026 directly using the official file API with the ProjectMumbai-AssetPreparation/8 user agent; each file was checked against its provider MD5 before integration. No live API calls, accounts, paid assets or online downloads required during gameplay. Files may be commercially redistributed with the game; this isn't a Poly Haven-endorsed project.

| Game material | Source | Source maps |
| --- | --- | --- |
| asphalt | https://polyhaven.com/a/asphalt_02 | diffuse, GL normal, roughness (1K JPEG) |
| pavers | https://polyhaven.com/a/pavement_02 | diffuse, GL normal, roughness (1K JPEG) |
| plaster | https://polyhaven.com/a/plastered_wall_02 | diffuse, GL normal, roughness (1K JPEG) |
| concrete | https://polyhaven.com/a/concrete_wall_008 | diffuse, GL normal, roughness (1K JPEG) |
| grass | https://polyhaven.com/a/leafy_grass | diffuse, GL normal, roughness (1K JPEG) |
| cotton clothing and backpack | https://polyhaven.com/a/cotton_jersey | diffuse, GL normal, roughness (source 1024 x 1025 JPEG) |
| potted foliage | https://polyhaven.com/a/potted_plant_02 | official glTF, mesh binary and six 1K JPEG material maps |

Provider files were renamed for game material lookup; original map data and glTF file data were retained, with Godot mipmap/normal interpretation metadata adjusted. Color tint and world/UV scaling adapted in engine. Plants are decorative, not new collision obstacles; mobile and Low quality use simple local procedural silhouettes. Original V7 procedural material maps retained for fallback/development provenance. All original game geometry and animation remain authored game content. No third-party human model was included: one candidate download returned an explicit provider block placeholder, which was removed. Future realistic skin meshes and locomotion animation require a verified redistributable source and separate QA.

## V9 skinned characters and locomotion
Five bundled GLB files were generated locally on 2026-12-31 with Ara3D CLI 0.34.0 (registry tarball SHA-512 verified; no global installation; ARA3D_TELEMETRY=0, DO_NOT_TRACK=1). Source: https://github.com/olatunde85/3d-gen ; package: https://www.npmjs.com/package/ara3d/v/0.34.0 ; CLI MIT. Generated character configuration files under tools/ permit reproduction; no third-party generator code ships in this game.
Human body, rig, textures, eyes, hair and MakeHuman clothing: CC0 1.0 (original data/license copied to assets/v9_humans/MAKEHUMAN_SOURCE_LICENSE.txt; https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md). Ara-authored wardrobe and fitted backpack: **Ara 3D Gen**, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/ ; https://github.com/olatunde85/3d-gen/releases). Modifications: original parameterized commuter, separate seated pose without worn bag, and two citizens, detail levels, different clothing colors, engine scale/orientation, timing and NPC variations. No real product likeness.
The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. CMU permits commercial products containing the motion, but not direct resale of motion files. Motion is embedded in original game characters and is neither sold nor offered as a stand-alone animation pack. Source: https://mocap.cs.cmu.edu/ ; CMU terms in bundled data LICENSE.txt. If other Ara motion uses 100STYLE, credit: https://www.ianxmason.com/100style/ (CC BY 4.0). Ara-generated gesture/idle motion used only as embedded character clips.
Automatic download from provider verified and completed by the official pinned CLI; no network dependency at gameplay time.
a9885d1c75d9c82e48074e27d156a5219132bdfa06f77f6c12efaf51999fa186  assets/v9_humans/cafeowner.glb
6351db75877b3fce7ab2cc40dfa88992c494c4cf9517254bdaca32b370b1f706  assets/v9_humans/commuter_low.glb
abf2515fdf760f4e7a444a8de38ec4ce31b74143cea6392ce6f174fba87aaa3e  assets/v9_humans/commuter_medium.glb
e90b8e25e55f919e0376f5e5a08c5323d99945cfcd9ab64ddc164e7420aecc4e  assets/v9_humans/commuter_seated.glb
1ea5a1570f34d5e2b6b9b2b380b29eac2ca41246df63be5045d16214dcc6b905  assets/v9_humans/shopkeeper.glb

V9 optimized release imports extracted character textures with WebP-style lossy disk compression and distance/role-specific max texture dimensions (2K primary face kept; 1K secondary skin; lower detail teeth, brows and other small features). Original verified GLBs remain intact. Raw extracted textures and exact Godot .import configurations are included in final source archive for reproducibility.

## V20 web adaptation
Bundled GLBs preserve the original rig, vertex and embedded animation buffers. `scripts/optimize-v9-glb.py` resizes and recompresses image buffers only. Player is normalized to 1.78 m before existing avatar scale; mobile uses lower model and at most one nearby upgraded NPC (Low graphics disables upgraded NPCs). The V19 geometry remains a rendering fallback and preserves special interaction animations. Wardrobe tint, actual in-game footwear fitting and seated hip alignment are implemented in `src/human-v9.js`.

Optimized web GLB SHA256:
    cafeowner.glb 3743528 -> 1970552 d88bd4e1df39786a12a8aac78b0f32abfb2425d4aecc046753e4420301240297
    commuter_low.glb 4339276 -> 2703648 1e6d48e18f88e6d48b2549c0c8ee0d381eae0480df00cdae8998c9149ce44e22
    commuter_medium.glb 4960120 -> 3775768 2733fa159e2f75c383217cb964f5482eda04c198fed63512d5d0aa596e039b76
    commuter_seated.glb 3754280 -> 2118652 8b1361c119950ea10c5e0d1dc11af9ac86ca42b2ced05a6e3c75177614ff6ec2
    shopkeeper.glb 4180628 -> 2355164 ae6ac2d33a3f596775c34feeb2a967ca97604218dad64b571aeb45e0f3ef5efc

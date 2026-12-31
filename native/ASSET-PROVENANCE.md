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

## V10 mapped Colaba pilot
Map source, original conversion and ODbL 1.0 database are bundled at assets/colaba/. See assets/colaba/DATA-LICENSE.md and the public data download at https://yeolawalaa-arch.github.io/game/colaba-map/. © OpenStreetMap contributors. Real geographic road and public landmark footprints are preserved; heights/visual facades and lanes are estimates. In-game district routing is a local, fictional gameplay simulation, not real navigation. The V8 photographic CC0 material sets are reused; no new proprietary street imagery or commercial affiliation is implied. No real shops, transactions or interiors are claimed. The original Web pilot's Three.js credit in DATA-LICENSE.md identifies its renderer only; this native build uses Godot.

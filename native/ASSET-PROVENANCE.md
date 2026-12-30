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

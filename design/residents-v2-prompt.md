# 居民图集 v2

2026-12-04，使用内置 image_gen 工具。项目资产：`game/assets/residents-v2.png`，1536×1024 RGBA，四列三行。风格参考：`game/assets/village-actions-v1.png`；参考图未改动。保留生成的透明通道，游戏运行时按每格alpha边界裁切并分离脚部，未用外部脚本重绘图像。

## 生成提示词

Use case: stylized-concept. Generate ONE production game sprite atlas for the cozy original witch-life game 梦乡. The attached image is a STYLE REFERENCE only: warm hand-painted pixel illustration, dark warm outlines, tender small woodland beings. Create a new atlas of exactly 12 DISTINCT FULL-BODY residents, four columns by three rows of equal cells, ordered left-to-right top-to-bottom. Transparent alpha background everywhere between characters; no scenery, floor, labels, shadows, gridlines or text. Every resident stands upright facing mostly front with a slight three-quarter turn; clearly separated two boots at the bottom, two arms, full ears/antennae visible, no clipped body. Same baseline and comparable scale within every cell, centered, generous transparent gutters. They must read at 80 pixels tall, with strong silhouettes and restrained details, about 2.5 heads tall.

Row 1: (1) moss-green little sprout scholar with two large leaf ears and a small white flower, mustard scarf, green vest, tiny satchel, brown boots; (2) warm chestnut fox shopkeeper, cream muzzle and tail tip, pine-green shirt and cream seed-pocket apron, brown boots; (3) slate-blue fox fisherman, cream muzzle, floppy fisher hat and navy vest, little tackle pouch, boots; (4) elderly sage-green sprout herbalist, fern crown, round spectacles, aubergine shawl, patchwork skirt and boots.

Row 2: (5) lilac moth carpenter with short rounded wings, dark plum shirt, brown leather apron with brass tool loop, boots; (6) sandy-brown fox barista with a dark brown waistcoat, rolled cream sleeves and teal neckerchief, boots; (7) golden sprout baker with a wheat-leaf tuft, soft baker cap, cream apron over ochre dress, boots; (8) blue-gray moth librarian with broad book-shaped wings, round glasses, indigo capelet, copper satchel and boots.

Row 3: (9) honey-colored moth beekeeper with amber wings, simple cream hood, olive tunic and a wax-yellow apron, boots; (10) dusty-rose fox orchard keeper with cream muzzle, small straw hat, moss-green overalls, boots; (11) mist-green sprout tea host with an elegant curled leaf tuft, long muted jade robe, oatmeal sash and boots; (12) turquoise sprout naturalist with reed-leaf tuft, cream field jacket with pockets, blue scarf and boots.

Each has expressive calm eyes, cheeks and an individual face; not geometric placeholder blobs. Preserve the art direction of the reference while making all these residents coherent and carefully illustrated. No humans, no witch protagonist, no duplicate characters, no oversized handheld props obscuring body, no glow. Output landscape 1536x1024 if available. Real transparent PNG, not a checkerboard drawing.

## 使用边界

已检查12格的alpha有效边界均留在本格内，头部和双脚未跨格；实际页面检查阿栗头像与地图显示。生成结果提供独立人物形象，不将其称为已生成四方向完整动画。

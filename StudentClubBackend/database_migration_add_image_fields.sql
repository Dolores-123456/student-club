-- 为 activities 表添加 image 字段
ALTER TABLE activities ADD COLUMN image TEXT;

-- 为 clubs 表添加 image 字段
ALTER TABLE clubs ADD COLUMN image TEXT;

-- 注意：如果数据库已经存在数据，可以执行以下更新语句为现有记录分配默认图片
-- UPDATE activities SET image = 'https://source.unsplash.com/random/800x600/?activity' WHERE image IS NULL;
-- UPDATE clubs SET image = 'https://source.unsplash.com/random/800x600/?club' WHERE image IS NULL;

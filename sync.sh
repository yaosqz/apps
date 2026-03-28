#!/bin/bash

# 将指定项目的h5构建文件同步到 ../appbuild 目录下对应项目的 www 目录

echo "Which project to sync?"
echo "a) taodian"
echo "c) chilemei"
echo "j) jingdian"
echo "t) tuantuan"
read -p "Enter choice (a/c/j/t): " choice

case "$choice" in
    a)
        project="taodian"
        ;;
    c)
        project="chilemei"
        ;;
    j)
        project="jingdian"
        ;;
    t)
        project="tuantuan"
        ;;
    *)
        echo "Invalid choice"
        exit 1
        ;;
esac

src="./${project}/dist/build/h5"
dst="../appnouni/${project}/www"

if [ ! -d "$src" ]; then
    echo "Source directory not found: $src"
    exit 1
fi

rm -rf "$dst"
mkdir -p "$dst"
cp -r "$src"/* "$dst"
echo "Synced $project successfully"
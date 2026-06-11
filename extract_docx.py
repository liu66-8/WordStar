import docx

# 读取docx文件
doc = docx.Document('《单词星图》产品需求文档 V1.0.docx')

# 提取所有段落文本
text = []
for paragraph in doc.paragraphs:
    text.append(paragraph.text)

# 将文本写入txt文件
with open('需求文档内容.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(text))

print('文档内容已提取到 需求文档内容.txt 文件中')
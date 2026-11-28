import pathlib
p = pathlib.Path('index.js')
lines = p.read_text().splitlines()
# السطر 34 هو index 33
lines[33] = "    if (cmdName === 'القائمة') cmdName = 'menu'"
# نكتبوها بكود unicode باش التيرمينال ما يخربقهاش
lines[33] = "    if (cmdName === '\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629') cmdName = 'menu'"
p.write_text('\n'.join(lines) + '\n')
print('تصلح')

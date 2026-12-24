"""Pack the game into one HTML file for game sites: python3 build_single.py OUT.html"""
import re, sys, pathlib
here = pathlib.Path(__file__).parent
html = (here / 'index.html').read_text()
html = re.sub(r'<meta name="claude:search"[^>]*>\n', '', html)
def inline(m):
    js = (here / m.group(1)).read_text()
    js = re.sub(r"if \(location\.hash === '#test'\).*\n", '', js)  # no test hook on a leaderboard site
    return '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>'
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
assert '<script src' not in html and '#test' not in html
pathlib.Path(sys.argv[1]).write_text(html)
print(len(html) // 1024, 'KB')

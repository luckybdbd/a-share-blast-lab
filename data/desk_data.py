"""Local minute history. Keep intraday samples separate from daily summaries."""
import json, hashlib
from pathlib import Path

def save(path, data):
    path.parent.mkdir(exist_ok=True)
    tmp = path.with_suffix('.tmp')
    tmp.write_text(json.dumps(data, ensure_ascii=False, separators=(',',':')), encoding='utf8')
    tmp.replace(path)

def load(path):
    return json.loads(path.read_text(encoding='utf-8-sig')) if path.exists() else {}

def archive(root, payload, members):
    base = root/'desk'
    save(base/'members.json', {g['id']:sorted(members[g['name']]) for g in payload['groups']})
    day = payload['dataDate']
    save(base/'stages.json',{'stamp':payload['generatedAt'],'groups':{g['id']:members[g['name']] for g in payload['groups']}})
    path = base/(day+'.json')
    frames = load(path)
    frames[payload['generatedAt'][11:16]] = {g['id']:[g['bullPct'],g['turnBull'],g['total'],g['score'],g['bull'],hashlib.sha256(','.join(sorted(members[g['name']])).encode()).hexdigest()[:16]] for g in payload['groups']}
    save(path,frames)
    save(base/'days.json',sorted(p.stem for p in base.glob('????-??-??.json'))[::-1])

def record_flow(root, stamp, stocks, host):
    base = root/'desk'
    quotes(root,stamp,stocks,host)
    groups = load(base/'members.json')
    if not groups:
        return
    by_code = {s['code']:s for s in stocks if s.get('flow_yi') is not None}
    frame = {}
    for key,codes in groups.items():
        rows = [by_code[c] for c in codes if c in by_code]
        if rows and len(rows)==len(codes):
            import hashlib
            frame[key]=[round(sum(r['flow_yi'] for r in rows),4),
                        round(sum(r.get('amount_yi') or 0 for r in rows),3),
                        hashlib.sha1(','.join(codes).encode()).hexdigest()[:12]]
    path = base/(stamp.strftime('%Y-%m-%d')+'-flow.json')
    frames = load(path)
    frames[stamp.strftime('%H:%M')] = ['新浪' if host.startswith('sina') else '东财',frame]
    save(path,frames)
    manifest=base/'fund-days.json'
    if not manifest.exists() or stamp.strftime('%Y-%m-%d') not in load(manifest):
        save(manifest,sorted(p.name[:10] for p in base.glob('????-??-??-flow.json')))

if __name__ == '__main__':
    from build_group_intraday_trends import LOG_PATTERN, LOG_PATH, load_market
    market=load_market()
    ids={g['name']:g['id'] for g in market['groups']}
    base=Path(__file__).parent/'desk'
    days={}
    with LOG_PATH.open(encoding='utf8',errors='ignore') as stream:
        for line in stream:
            m=LOG_PATTERN.match(line)
            if not m: continue
            key=ids.get(m['name'].strip())
            n=int(m['total'])
            if not key or not n: continue
            stamp=m['stamp']
            days.setdefault(stamp[:10],{}).setdefault(stamp[11:16],{})[key]=[round(int(m['bull'])/n*100,2),int(m['turn_bull']),n,None]
    for day,frames in days.items():
        path=base/(day+'.json')
        for t,items in load(path).items():
            frames.setdefault(t,{}).update(items)
        save(path,frames)
    print(len(days),'days')

def quotes(root,stamp,stocks,host):
    base=root/'desk'
    rows={s['code']:[s['name'],s.get('change_pct'),s.get('flow_yi')] for s in stocks}
    def count(codes):
        v=[rows[c][1] for c in codes if c in rows and rows[c][1] is not None]
        return [sum(x>0 for x in v),sum(x<0 for x in v),len(v),len(codes)]
    cache=load(base/'sina-members.json')
    boards={k:count(codes)+[date] for k,(date,codes) in cache.items()}
    save(base/'quotes.json',dict(stamp=stamp.strftime('%Y-%m-%d %H:%M'),source='新浪' if host.startswith('sina') else '东财',
        stocks=rows,market=count(rows),boards=boards))

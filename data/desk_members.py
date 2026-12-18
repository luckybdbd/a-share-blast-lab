"""Cache public Sina board constituents separately from quote collection."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path
from time import sleep
from desk_data import save,load
from capture_full_market_fund_flow import sina_json
root=Path(__file__).parent
path=root/'desk'/'sina-members.json'

def get(code):
    symbols=set()
    try:
        for page in range(1,100):
            rows=sina_json('Market_Center.getHQNodeData',dict(page=page,num=100,sort='symbol',asc=1,node=code,symbol='',_s_r_a='page'),8)
            if rows is None: break
            new={r['code'] for r in rows}
            if new and not new-symbols: return code,None
            symbols.update(new)
            if len(rows)<100: break
            sleep(.15)
        if not symbols and code.startswith('gn_'):
            rows=sina_json('MoneyFlow.ssl_bkzj_ssggzj',dict(page=1,num=1000,sort='r0_net',asc=0,bankuai=code),8)
            if len(rows)<1000:
                symbols={r['symbol'][2:] for r in rows}
        return code,sorted(symbols)
    except Exception:
        return code,None

if __name__=='__main__':
    old=load(path)
    boards=load(root/'full_market_intraday_latest.json')['boards']
    today=datetime.now().date().isoformat()
    keys=[b['code'] for b in boards if b['code'].startswith(('gn_','hangye_')) and old.get(b['code'],[None])[0]!=today]
    with ThreadPoolExecutor(4) as pool:
        for i,(code,items) in enumerate(pool.map(get,keys)):
            if items:old[code]=[today,items]
            if i%15==0:save(path,old)
    for board in boards:
        k=board['code']
        if k.startswith('hangye_Z') and len(k)==9:
            children=[b['code'] for b in boards if b['code'].startswith(k) and b['code']!=k]
            if children and all(old.get(c,[None])[0]==today for c in children):
                old[k]=[today,sorted({x for c in children for x in old[c][1]})]
    save(path,old)
    print(len(old),len(boards))

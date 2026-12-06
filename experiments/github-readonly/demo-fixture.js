// Browser-local mock: does not contact any server or prove backend authorization.
export const demoRecord={record_id:'DEMO_EVENT_001',question:'將虛構資訊「週五九點、藍色雨衣」改寫成一句提醒。',answer:'週五九點，記得帶藍色雨衣。',status:'MOCK_READY',updated_at:'2026-11-25T01:00:00Z',is_mock:true};
const lineExample = {
  record_id: 'DEMO_LINE_SYNC_001',
  question: '請給我一個出門前整理物品的方法。',
  answer: '先列出今天必帶的三樣物品，放在門邊同一個袋子裡，出門前再看一次清單。',
  status: 'MOCK_READY',
  updated_at: '2026-12-06T01:00:00Z',
  is_mock: true,
};
export function createDemoFixture(onCall=()=>{}, { syncMode = false } = {}){
  let record = syncMode ? null : demoRecord;
  let scenario='normal';const calls=[];
  return {
    syncExample(revision = 1) {
      if (!syncMode || ![1, 2].includes(revision)) throw Error('INVALID_DEMO_SYNC');
      const updated_at = revision === 1 ? lineExample.updated_at : '2026-12-06T02:00:00Z';
      if (record && record.updated_at >= updated_at) return { changed: false, count: 1 };
      record = { ...lineExample, updated_at };
      return { changed: true, count: 1 };
    },
    setScenario(value){scenario=value;},
    get calls(){return calls.map(c=>({...c}));},
    async fetch(endpoint,options){
      const url=new URL(endpoint),token=options.headers.Authorization;
      let status=200,body={ok:true,result:{record:{...record}}};
      if(url.pathname!=='/v1/me/record'||url.search||options.method!=='GET'||options.body!==undefined){status=400;body={ok:false,error:{code:'INVALID_REQUEST'}};}
      else if(scenario==='network'){calls.push({method:options.method,path:url.pathname,status:'未確認',authorizationPresent:!!token});onCall(calls);throw Error('DEMO_NETWORK_UNKNOWN');}
      else if(scenario!=='normal'&&scenario!=='malformed'){status=Number(scenario);body={ok:false,error:{code:({401:'UNAUTHENTICATED',403:'FORBIDDEN',404:'RECORD_NOT_FOUND',503:'DATA_UNAVAILABLE'})[status]}};}
      else if(!token){status=401;body={ok:false,error:{code:'UNAUTHENTICATED'}};}
      else if(token!=='Bearer DEMO_A_NOT_A_CREDENTIAL'){status=403;body={ok:false,error:{code:'FORBIDDEN'}};}
      else if(!record){status=404;body={ok:false,error:{code:'RECORD_NOT_FOUND'}};}
      else if(scenario==='malformed')body.result.record.is_mock=false;
      calls.push({method:options.method,path:url.pathname,status,authorizationPresent:!!token});onCall(calls);
      return new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'}});
    }
  };
}

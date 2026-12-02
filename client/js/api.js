let csrfToken='';

async function fetchWithTimeout(url,options={},timeoutMs=15000){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeoutMs);
  try{
    return await fetch(url,{...options,signal:controller.signal});
  }catch(error){
    if(error.name==='AbortError')throw new Error('The server took too long to respond. Check your connection and try again.');
    throw error;
  }finally{clearTimeout(timer)}
}

async function refreshCsrf(){
  const response=await fetchWithTimeout('/api/v1/csrf',{credentials:'same-origin',cache:'no-store'});
  if(!response.ok)throw new Error('Your session could not be refreshed. Reload the page and sign in again.');
  const data=await response.json();
  if(!data.csrfToken)throw new Error('The server did not provide a security token. Reload the page and try again.');
  csrfToken=data.csrfToken;
  return csrfToken;
}

const isSafeMethod=method=>['GET','HEAD','OPTIONS'].includes(method);

async function send(path,options,method){
  const headers={
    ...(options.body instanceof FormData?{}:{'Content-Type':'application/json'}),
    ...(options.headers||{})
  };
  if(!isSafeMethod(method))headers['CSRF-Token']=csrfToken;
  return fetchWithTimeout(`/api/v1${path}`,{
    credentials:'same-origin',
    cache:'no-store',
    ...options,
    headers
  });
}

export async function api(path,options={}){
  const method=(options.method||'GET').toUpperCase();
  if(!isSafeMethod(method)&&!csrfToken)await refreshCsrf();

  let response=await send(path,options,method);
  let data= response.status===204 ? null : await response.json().catch(()=>({}));

  // A stale CSRF token is rejected before the route handler runs, so it is
  // safe to fetch a fresh token and retry this request exactly once.
  if(response.status===403&&data?.error?.code==='CSRF_INVALID'&&!isSafeMethod(method)){
    await refreshCsrf();
    response=await send(path,options,method);
    data=response.status===204?null:await response.json().catch(()=>({}));
  }

  if(response.status===204)return null;
  if(!response.ok)throw new Error(data?.error?.message||'The request could not be completed.');

  // Login/signup regenerate the session, which also replaces its CSRF secret.
  if(path==='/auth/login'||path==='/auth/signup'){
    // Authentication already succeeded. A failed token refresh must not
    // leave the submit button spinning or make a successful login look failed.
    try{await refreshCsrf()}catch{csrfToken=''}
  }
  if(path==='/auth/logout')csrfToken='';
  return data;
}

export async function request(path,options={}){return api(path,options)}

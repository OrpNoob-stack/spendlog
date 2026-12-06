function fail(res,status,code,message){return res.status(status).json({error:{code,message}})}
function notFound(req,res){return fail(res,404,'NOT_FOUND','Endpoint not found.')}
function errorHandler(err,req,res,next){
  console.error('[server error]',err.message);
  if(err.name==='ValidationError'||err.name==='CastError') return fail(res,400,'VALIDATION_ERROR','Invalid expense data.');
  if(err.type==='entity.too.large') return fail(res,413,'PAYLOAD_TOO_LARGE','Request body is too large.');
  if(err instanceof SyntaxError && 'body' in err) return fail(res,400,'INVALID_JSON','Malformed JSON request.');
  return fail(res,500,'SERVER_ERROR','Something went wrong. Please try again.');
}
module.exports={fail,notFound,errorHandler};

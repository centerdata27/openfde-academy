import { env } from 'cloudflare:workers';
import { getLearner } from '../../learner';
import foundations from '@/curriculum/foundations.js?raw';
import engineering from '@/curriculum/engineering.js?raw';
import intelligence from '@/curriculum/intelligence.js?raw';
import professional from '@/curriculum/professional.js?raw';
import missions from '@/curriculum/missions.js?raw';
import syntax from '@/curriculum/syntax.js?raw';
import syntax_tools from '@/curriculum/syntax-tools.js?raw';
import syntax_basics from '@/curriculum/syntax-basics.js?raw';
import syntax_web from '@/curriculum/syntax-web.js?raw';
import syntax_data from '@/curriculum/syntax-data.js?raw';
import syntax_ai from '@/curriculum/syntax-ai.js?raw';
import syntax_launch from '@/curriculum/syntax-launch.js?raw';
import syntax_capstone from '@/curriculum/syntax-capstone.js?raw';
import classroom from '@/curriculum/classroom.js?raw';
import labs from '@/curriculum/labs.js?raw';
import projects from '@/curriculum/projects.js?raw';
import runner from '@/curriculum/runner.js?raw';
import profile from '@/curriculum/profile.js?raw';
import career from '@/curriculum/career.js?raw';
import instructor from '@/curriculum/instructor.js?raw';
import customers from '@/curriculum/customers.js?raw';
import challenges from '@/curriculum/challenges.js?raw';
import interviews from '@/curriculum/interviews.js?raw';
import practicum from '@/curriculum/practicum.js?raw';
import sourceArchive from '@/curriculum/OpenFDE-source.zip?url&inline';

export const dynamic = 'force-dynamic';
const privateHeaders = {
  'Cache-Control':'private, no-store, max-age=0',
  'Cross-Origin-Resource-Policy':'same-origin',
  'X-Content-Type-Options':'nosniff'
};
const scripts = [foundations,engineering,intelligence,professional,missions,
  labs,projects,runner,profile,
  syntax,syntax_tools,syntax_basics,syntax_web,syntax_data,syntax_ai,syntax_launch,syntax_capstone,
  classroom,
  career,instructor,customers,challenges,interviews,practicum,'window.studyReady = true;'];

export async function GET(request: Request) {
  const learner = await getLearner(request);
  if (!learner) return new Response('Sign in to OpenFDE to start learning.',{status:401,headers:privateHeaders});
  const enrolled = await env.DB!.prepare('SELECT 1 AS enrolled FROM learners WHERE account=?')
    .bind(learner.userId).first();
  if (!enrolled) return new Response('Please finish your learner profile.',{status:403,headers:privateHeaders});
  const section = new URL(request.url).searchParams.get('part');
  if (section==='access') return Response.json({account:learner.userId},{headers:privateHeaders});
  if (section==='source') {
    const packed = sourceArchive.split(',')[1];
    const file = Uint8Array.from(atob(packed),c=>c.charCodeAt(0));
    return new Response(file,{headers:{...privateHeaders,'Content-Type':'application/zip',
      'Content-Disposition':'attachment; filename="OpenFDE-source.zip"'}});
  }
  if(section==='materials') return new Response(scripts.join('\n;\n'),{
    headers:{...privateHeaders,'Content-Type':'text/javascript; charset=utf-8'}
  });
  return new Response('Unknown resource.',{status:404,headers:privateHeaders});
}

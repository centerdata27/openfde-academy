// Publish only the details needed by course lists, search and the roadmap.
import {readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const context = vm.createContext({window:{lessons:{}}});
for(const file of ['engineering','foundations','intelligence','professional','missions','labs','projects']){
  vm.runInContext(readFileSync('curriculum/'+file+'.js','utf8'),context);
}
const catalog = {
  lessons:Object.fromEntries(Object.entries(context.window.lessons).map(([id,rows])=>[
    id,rows.map(({title,minutes,lang})=>({title,minutes,lang}))
  ])),
  missions:context.window.missions.map(({title})=>({title})),
  labNames:vm.runInContext('labs.map(l=>l.name)',context),
  projectNames:vm.runInContext('projectBriefs.map(p=>p.name)',context)
};
writeFileSync('public/catalog.js','Object.assign(window,'+JSON.stringify(catalog)+');\n');

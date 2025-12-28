import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';
import { Industries } from './pages/industries/industries';
import { Cloud } from './pages/service/cloud/cloud';
import { Cyber } from './pages/service/cyber/cyber';
import { Data } from './pages/service/data/data';
import { Dev } from './pages/service/dev/dev';
import { Health } from './pages/industries/health/health';
import { Manufacture } from './pages/industries/manufacture/manufacture';
import { Finance } from './pages/industries/finance/finance';
import { EComm } from './pages/industries/e-comm/e-comm';
import { Home } from './home/home';

export const routes: Routes = [
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'service',component:Service},
    {path:'industries',component:Industries},
    {path:'cloud',component:Cloud},
    {path:'cyber',component:Cyber},
    {path:'data',component:Data},
    {path:'dev',component:Dev},
    {path:'health',component:Health},
    {path:'manufacture',component:Manufacture},
    {path:'finance',component:Finance},
    {path:'e-comm',component:EComm},
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home}

];

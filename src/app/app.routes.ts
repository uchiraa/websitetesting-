import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Shop } from './shop/shop';
import { Contact } from './contact/contact';
import { ShopSingle } from './shop-single/shop-single';
import { Signin } from './signin/signin';
import { Register } from './register/register';
import { Category } from './category/category';
import { Asus1 } from './asus1/asus1';
import { Asus2 } from './asus2/asus2';
import { Asus3 } from './asus3/asus3';
import { Asus4 } from './asus4/asus4';
import { ShopComputer } from './shop-computer/shop-computer';
import { Asus5 } from './asus5/asus5';
import { Asus6 } from './asus6/asus6';
import { Asus7 } from './asus7/asus7';
import { Asus8 } from './asus8/asus8';
import { Asus9 } from './asus9/asus9';
import { Asus10 } from './asus10/asus10';
import { Asus11 } from './asus11/asus11';

export const routes: Routes = [
  { path: '', component: Home },               // Default route
    { path: 'home', component: Home },
    { path: 'shop-single', component: ShopSingle },
    { path: 'about', component: About },
    { path: 'shop', component: Shop },
    { path: 'contact', component: Contact },
    { path: 'signin', component: Signin},
    { path: 'register', component: Register},
    { path: 'category/:headphones', component: Category},
    { path: 'asus1', component: Asus1},
    { path: 'asus2', component: Asus2},
    { path: 'asus3', component: Asus3},
    { path: 'asus4', component: Asus4},
    { path: 'shop-computer', component: ShopComputer},
    { path: 'asus5', component: Asus5},
    { path: 'asus6', component: Asus6},
    { path: 'asus7', component: Asus7 },
    { path: 'asus8', component: Asus8 },
    { path: 'asus9', component: Asus9 },
    { path: "asus10", component: Asus10 },
    { path: "asus11", component: Asus11 }
]

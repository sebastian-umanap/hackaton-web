'use client';

import { Reto1 } from "./component/reto1"
import { Reto1Normal } from "./component/reto1normal";
import Reto4 from "./component/reto4";
import { useMemo, useState } from 'react';
import ProgressBar from './component/ProgressBar';
import FullForm from "./component/FullForm";
import PasswordGenerator from "./component/PasswordGenerator";

export default function Home() {
  return (

    <main>
    <section>
          <Reto1 />
    </section>
    <section>
          <Reto1Normal/>
    </section>
    <section>
      <FullForm/>
    </section>
    <section>
       <Reto4/>
    </section>
    <section>
      <PasswordGenerator/>
    </section>
          
    </main>

  );
}

// src/app/commission/page.tsx

import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'E.D.A.I. | Commission a Test',
  description:
    'Fixed, public prices for an E.D.A.I. test of an AI tool. No email needed to see them.',
};

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-lg text-amber-100/80 leading-relaxed">{children}</p>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl md:text-3xl font-bold text-amber-500 pt-4">{children}</h2>
);

const Item = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start">
    <span className="text-amber-500 mr-3">•</span>
    <span>{children}</span>
  </li>
);

export default function CommissionPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-amber-900/30 bg-gradient-to-b from-black via-amber-950/10 to-black py-16 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <p className="text-amber-500 font-mono text-sm">E.D.A.I.</p>
          <h1 className="text-4xl md:text-6xl font-bold text-amber-500 tracking-tight">
            Commission a Test
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <P>
            If you are about to adopt an AI tool, or already have, and you want to know whether it does what it claims, you can commission an E.D.A.I. test.
          </P>
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-6">
            <P>
              The prices are on this page. You do not have to give me your email to see them.
            </P>
          </div>

          <H2>Who pays, and why</H2>
          <P>
            The person or institution that carries the risk if the tool fails pays for the test: a school deciding about a tool its staff use, a clinic, a parents&apos; group. The company that makes the tool does not pay. A maker paying for its own badge wants to pass. A buyer paying for a test wants the truth.
          </P>

          <H2>The fee</H2>
          <P>Every test has a fixed price, agreed in writing before the work starts.</P>
          <p className="text-lg text-amber-300 font-semibold">
            One campus, one clinic, one small business, one parents&apos; group
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-amber-100/90 border border-amber-900/40">
              <thead>
                <tr className="bg-amber-950/30">
                  <th className="p-3 border-b border-amber-900/40"></th>
                  <th className="p-3 border-b border-amber-900/40 text-amber-400">Founding rate</th>
                  <th className="p-3 border-b border-amber-900/40 text-amber-400">Standard rate</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-b border-amber-900/40">Public school, or nonprofit</td>
                  <td className="p-3 border-b border-amber-900/40">$2,584</td>
                  <td className="p-3 border-b border-amber-900/40">$4,181</td>
                </tr>
                <tr>
                  <td className="p-3">Private school, or company</td>
                  <td className="p-3">$4,181</td>
                  <td className="p-3">$6,765</td>
                </tr>
              </tbody>
            </table>
          </div>
          <P>
            <strong className="text-amber-300">Several sites, a district, or a large institution:</strong> scoped together, starting at $10,946.
          </P>
          <P>
            The founding rate applies to the first three commissioned tests. After that, the standard rate applies. No institution has paid the standard rate yet, because none has commissioned a test yet.
          </P>
          <P>
            <strong className="text-amber-300">Payment:</strong> half when the work begins, half when you receive the findings. Some public bodies can only pay for work already delivered. For them, the first half is billed when I deliver the written test plan, which comes before any testing starts.
          </P>
          <P>
            The fee is the same whatever the test finds: good, bad, or nothing at all. I am paid for the test, never for the verdict. If my pay depended on finding a problem, I would have a reason to find one, and you would have a reason to doubt me.
          </P>

          <H2>Why these numbers</H2>
          <P>
            Each price is a step in the Fibonacci sequence. Each number is the sum of the two before it (1, 1, 2, 3, 5, 8, and on), and each step is about 1.618 times the last. That ratio is the golden ratio, the proportion shells, seeds and branches follow as they grow.
          </P>
          <P>
            I chose it on purpose. This work is often for schools, and a price built from mathematics honors what schools exist to give.
          </P>
          <P>
            The ladder also does a second job. Public and private schools do not have the same money, and I don&apos;t think they should pay the same. So during the founding period, a private school pays exactly what a public school will pay at the full rate. After that, the private rate is one step higher. The schools with more help carry the work for the schools with less.
          </P>

          <H2>What a test includes</H2>
          <ul className="text-lg text-amber-100/80 leading-relaxed space-y-3 list-none pl-0">
            <Item>One tool, scoped on paper with you before anything starts.</Item>
            <Item>
              A written test plan. The questions and the pass marks are time-stamped on a public ledger (Hedera) before the work begins, so they cannot be changed afterward to fit the result.
            </Item>
            <Item>
              The result in plain language, delivered to you first, with ten days to correct any factual error before publication.
            </Item>
            <Item>
              The full process record published on edai.quest, with names removed unless you ask for them in.
            </Item>
            <Item>
              You can stop the test at any point before publication. If you do, I publish only that it was stopped.
            </Item>
          </ul>

          <H2>If the test finds something serious</H2>
          <P>
            That is a separate conversation, and it only happens after the test is finished and delivered.
          </P>
          <P>
            If you want help with what the test found, I can offer that as a second piece of work, scoped and priced by its size. That can mean understanding the finding, documenting it, and a proposal for addressing it. You are free to say no, or to take the finding to someone else. Sometimes someone else is the right call, for example when it crosses into legal territory.
          </P>
          <P>
            The finding does not change the price of the test. The test is already paid for, at the fixed fee, before any of this comes up.
          </P>

          <H2>What exists today</H2>
          <P>
            E.D.A.I. is one person, Gage Cass Woodle. One field test has been run (
            <Link href="/field-tests/001-jev-calibration" className="underline text-amber-400">
              Field Test 001
            </Link>
            , pre-registered on Hedera, results sealed). No institution has commissioned a test yet. You would be among the first, and I will say so.
          </P>

          <div className="pt-6 flex flex-wrap gap-4">
            <a
              href="mailto:gagewoodle@aiforallapp.com?subject=Commission%20an%20E.D.A.I.%20test"
              className="px-6 py-3 bg-yellow-600 text-black font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Write to Gage
            </a>
            <Link
              href="/"
              className="px-6 py-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold rounded-lg hover:bg-amber-500/20 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/protocol"
              className="px-6 py-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold rounded-lg hover:bg-amber-500/20 transition-colors"
            >
              The Protocol
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

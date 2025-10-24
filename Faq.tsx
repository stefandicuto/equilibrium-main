"use client";
import { useEffect } from "react";

export default function Faq() {
  useEffect(() => {
    const detailsEls = Array.from(document.querySelectorAll("details[data-faq]"));
    detailsEls.forEach((d) =>
      d.addEventListener("toggle", () => {
        if ((d as HTMLDetailsElement).open) {
          detailsEls.forEach((o) => {
            if (o !== d) (o as HTMLDetailsElement).open = false;
          });
        }
      })
    );
    return () => {
      detailsEls.forEach((d) => d.replaceWith(d.cloneNode(true)));
    };
  }, []);

  const items = [
    { q: "What is EQUILIBRIUM?", a: ["EQUILIBRIUM is a social dining experience where people meet to share real conversation, meaningful moments, and authentic connection.", "It's about restoring balance to social life through generosity, gratitude, and shared discovery."] },
    { q: "How does it work?", a: ["Members can start or join a social dining experience.", "Set preferences—cuisine, price, date, time—and choose how many members to invite.", "We arrange the restaurant and bring together compatible members.", "When you join, you receive a matching invitation.", "Arrive, enjoy, and connect."] },
    { q: "Who pays for the dinner?", a: ["The member who starts the social dining experience pays for the table at the restaurant.", "A simple gesture that keeps the spirit balanced."] }
  ];

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light mb-8">FREQUENTLY ASKED QUESTIONS</h2>
        </div>
        <div className="space-y-4" id="faq">
          {items.map((item, i) => (
            <details key={i} className="bg-gray-50 rounded-lg overflow-hidden group" data-faq>
              <summary className="w-full px-8 py-6 cursor-pointer flex justify-between items-center hover:bg-gray-100">
                <h3 className="text-xl font-light">{item.q}</h3>
                <svg className="w-6 h-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-8 pb-6 text-lg text-gray-700 font-light leading-relaxed space-y-4">
                {item.a.map((p, idx) => (<p key={idx}>{p}</p>))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

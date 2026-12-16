const groups = {
  neuro: [
    ['Enxaqueca', 'Avaliação de dores de cabeça recorrentes.'],
    ['Tontura', 'Investigação de alterações do equilíbrio.'],
    ['Convulsões', 'Avaliação de episódios convulsivos.'],
    ['Memória', 'Atenção às queixas de memória e cognição.'],
    ['Tremores', 'Avaliação de alterações dos movimentos.'],
    ['Sono', 'Atenção às dificuldades relacionadas ao sono.'],
  ],
  dev: [
    ['Autismo (TEA)', 'Atenção às particularidades do desenvolvimento.'],
    ['TDAH', 'Avaliação de queixas de atenção e impulsividade.'],
    ['Desenvolvimento', 'Acompanhamento dos marcos do desenvolvimento.'],
    ['Linguagem', 'Atenção à comunicação e à linguagem.'],
    ['TOD', 'Avaliação de dificuldades comportamentais.'],
  ],
};
for (const [id, items] of Object.entries(groups)) {
  document
    .getElementById(id)
    .insertAdjacentHTML(
      'beforeend',
      items
        .map(
          ([t, d], i) =>
            `<article class="tile"><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`,
        )
        .join(''),
    );
}
const modal = document.querySelector('dialog');
document
  .querySelectorAll('.agendar')
  .forEach((button) => (button.onclick = () => modal.showModal()));
document.querySelector('.close').onclick = () => modal.close();
const menu = document.querySelector('.menu'),
  links = document.querySelector('.links');
menu.onclick = () => menu.setAttribute('aria-expanded', links.classList.toggle('open'));
links.querySelectorAll('a,button').forEach((a) =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }),
);

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const entrance = gsap.timeline({ defaults: { duration: 0.65, ease: 'power2.out' } });
    entrance.from('.hero img', { scale: 0.96, opacity: 0.4 }).from(
      '.hero .eyebrow, h1, .hero p, .actions',
      {
        y: 16,
        opacity: 0,
        stagger: 0.08,
      },
      '<',
    );

    gsap.utils.toArray('.steps, .about .split, .intro, .cards, .cta .wrap').forEach((group) => {
      gsap.from(group.children, {
        y: 20,
        opacity: 0.2,
        stagger: 0.07,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: { trigger: group, start: 'top 95%', once: true },
      });
    });
  });
}

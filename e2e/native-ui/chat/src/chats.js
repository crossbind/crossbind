const NAMES = ['Camille', 'Léa', 'Hugo', 'Maman', 'Équipe projet', 'Nathan', 'Chloé', 'Louis', 'Emma', 'Papa', 'Jules', 'Manon'];
const LINES = ['Bien vu 👌', 'On se voit demain ?', 'Photo', 'Je t\'appelle ce soir', 'Merci !', 'C\'est noté', 'Haha', 'À tout à l\'heure'];

export default () => `<header class="large"><h1>Discussions</h1></header><ul>${NAMES.map((name, i) => `
    <li><button><img src="/photos/photo_${String(i === 0 ? 9 : i + 10).padStart(2, '0')}.jpg" alt=""><div><b>${name}</b><small>${LINES[i % LINES.length]}</small></div></button></li>`).join('')}</ul>`;

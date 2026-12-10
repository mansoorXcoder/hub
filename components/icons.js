const paths = {
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
 social:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm4-4a4 4 0 0 1 0 8',
 tech:'M8 6 2 12l6 6m8-12 6 6-6 6m-2-15-4 18',
 code:'M8 6 2 12l6 6m8-12 6 6-6 6',
 projects:'M3 7V5h7l2 2h9v13H3z',
 portfolio:'M4 7h16a1 1 0 0 1 1 1v12H3V8a1 1 0 0 1 1-1zM8 7V4h8v3M3 13h18m-11 0v2h4v-2',
 resumes:'M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6',
 resources:'M5 3h14v18l-7-4-7 4z',
 theme:'M20 15A8 8 0 0 1 9 4a9 9 0 1 0 11 11z',
 menu:'M4 6h16M4 12h16M4 18h16',
 search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 list:'M8 5h13M8 12h13M8 19h13M3 5h1m-1 7h1m-1 7h1',
 book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1zm0 0v14',
 spark:'M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7z',
 tools:'M14 4a5 5 0 0 0-5 6L3 16v4h4l6-6a5 5 0 0 0 6-6l-3 3-3-3 3-3z',
 game:'M8 7h8c3 0 5 3 6 8 0 3-2 4-4 2l-2-2H8l-2 2c-2 2-4 1-4-2 1-5 3-8 6-8zm0 2v4m-2-2h4m6 0h1m2 2h1',
 github:'M8 20c-4 1-4-2-6-2m14 4v-4c0-1-.4-1.6-1-2 3-.3 6-1.5 6-6 0-1.5-.5-2.5-1.4-3.5.1-.4.6-2-.2-3.5 0 0-1.2-.4-4 1.4a13 13 0 0 0-7 0C5.6 2.6 4.4 3 4.4 3c-.8 1.5-.3 3.1-.2 3.5C3.3 7.5 3 8.5 3 10c0 4.5 3 5.7 6 6-.6.4-1 1-1 2v4',
 linkedin:'M4 9v11m0-16v1m5 15V9m0 4c0-5 10-5 10 0v7',
 instagram:'M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zm13 5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm1-5h.1',
 location:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'
};
export function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const image = document.createElementNS(ns, 'svg');
  for (const [key, value] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linejoin':'round','stroke-linecap':'round','aria-hidden':'true',class:'icon'})) image.setAttribute(key, value);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', paths[name === 'resume' ? 'resumes' : name] || paths.resources);
  image.append(path);
  return image;
}

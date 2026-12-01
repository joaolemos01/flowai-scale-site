// Servidor falso da API do GitHub para os testes e2e (porta 4010).
import http from "node:http";

const repo = (name, extra) => ({
  name,
  html_url: `https://github.com/joaolemos01/${name}`,
  pushed_at: "2026-11-01T00:00:00Z",
  description: "Descrição de teste",
  language: "Java",
  homepage: null,
  fork: false,
  topics: ["portfolio"],
  ...extra,
});

const repos = [
  repo("site-betania-advocacia", { language: "HTML", pushed_at: "2026-11-30T00:00:00Z", homepage: "https://betaniabatistaadvocacia.com.br", topics: ["portfolio", "html", "docker"] }),
  repo("dio-spring-boot-learning-track", { fork: true, pushed_at: "2026-11-21T00:00:00Z", topics: ["portfolio", "spring-boot"] }),
  repo("api-notificacoes-design-patterns", { pushed_at: "2026-11-20T00:00:00Z", topics: ["portfolio", "java"] }),
  repo("repo-nulo", { description: null, language: null, homepage: "", pushed_at: "2026-10-01T00:00:00Z" }),
  repo("repo-oculto", { topics: [], pushed_at: "2026-12-01T00:00:00Z" }),
];

http
  .createServer((req, res) => {
    if (req.url?.startsWith("/users/joaolemos01/repos")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(repos));
      return;
    }
    res.writeHead(404).end();
  })
  .listen(4010, () => console.log("github fixture on 4010"));

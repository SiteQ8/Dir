<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Dir&#x27;">
  </picture>
</p>
<!-- /logo -->

# Dir' | درع

A cyber range for a fictional seawater desalination plant in Saudi Arabia. You choose the plant's defenses within a budget, launch an attack, and see whether they hold and what the safety system does when they do not. It runs in the browser in Arabic and English, and comes with an MCP server.

ميدان سيبراني يتدرب فيه المدافعون على حماية محطة تحلية افتراضية في السعودية، فيختارون دفاعاتها في حدود الميزانية، ثم يبدؤون هجوما ويرون هل تصمد، وماذا يفعل نظام السلامة إذا لم تصمد.

Open it at **https://dir.3li.info**

![The range in Arabic after an attack that the safety system stopped](media/range-ar.png)

## What it holds

- **The plant.** Six units from the seawater intake to the product water. Each shows one reading on the page, with its safe band, warning level and trip point, and the data holds a second.
- **Fifteen defenses.** Each has a cost, a place in the network, the IEC 62443 requirement it belongs to and the controls of the National Cybersecurity Authority (NCA) it answers. The budget is 70 points and all of them together cost 133, so something is always left out.
- **Four attacks**, in fifteen steps, each step tied to its technique in MITRE ATT&CK for ICS.
- **A response playbook** for each attack, in seven phases, with the point at which it is reported to the NCA.
- **The NCA reference.** The 4 domains, 23 subdomains and 47 main controls of the Operational Technology Cybersecurity Controls (OTCC-1:2022), with a mark on what your defenses cover.
- **A glossary** of 22 terms of operational technology and desalination, in both languages.

| Attack | What it goes for | How it ends with no defenses |
| --- | --- | --- |
| Remote access to the pumps | The discharge pressure | The safety system stops the plant |
| Targeting the safety system | The safety controller, then the pressure | The pumps and membranes are damaged |
| A faked chlorine reading | The chlorine dose | The safety system stops the plant |
| Ransomware across operations | The operations hosts | The control room goes blind |

## How to use it

1. Open the Defenses tab and choose what the budget allows. The page shows how many attacks your choice stops.
2. Go back to the range, choose an attack and launch it. It walks its path one step at a time.
3. A defense on the path stops it. If nothing does, the reading it goes for starts to move, and the safety system acts when it reaches the trip point.
4. Read the outcome, the lesson and the playbook, add what was missing and try again.

Only the attack on the safety system can cause damage, and any one of the five defenses on its path prevents it.

![Choosing defenses in English, with the budget and what each one stops](media/defenses-en.png)

## The MCP server

A read-only server over stdio, with no dependencies. A client that supports MCP can read the plant, the defenses, the attack paths, the playbooks and the NCA mapping, and try any set of defenses with the engine the site uses.

```json
{
  "mcpServers": {
    "dir": {
      "command": "npx",
      "args": ["-y", "github:SiteQ8/Dir"]
    }
  }
}
```

From a clone, run `node mcp/server.mjs`. To try it without a client, run `node mcp/server.mjs --selftest`.

| Tool | What it returns |
| --- | --- |
| `overview` | What the range is, its counts and the training notice |
| `list_units` | The six units, their readings with safe bands, and the safety system |
| `list_zones` | The levels of the network and the seven IEC 62443 foundational requirements |
| `list_controls` | The defenses with level, requirement, NCA controls, cost and what they block, detect or restore |
| `list_otcc` | The OTCC reference: 4 domains, 23 subdomains and 47 main controls |
| `list_scenarios` | The attacks, with a short summary of each |
| `get_scenario` | One attack in full: every step, its ATT&CK technique, the lesson and the playbook |
| `plan_defense` | One attack against the defenses you pass, with the state of each step and the outcome |
| `assess_posture` | The budget spent, the coverage, and how many attacks a set of defenses stops |
| `glossary` | The glossary, with an optional search in Arabic or English |
| `sources` | The sources behind the range |

## Work on it

Node 18 or newer, and no packages to install.

```
git clone https://github.com/SiteQ8/Dir.git
cd Dir
npm run build       # data/src to docs/data/bundle.json, with cross-checks
npm test            # data, engine, wording, page and MCP tests
npm run preflight   # build check, tests and release checks in one go
python3 -m http.server 8000 --directory docs
```

- `data/src` holds the plant, the network, the defenses, the attacks, the glossary and every word of the site in both languages.
- `docs/assets/core.js` is the engine. The site and the MCP server share it.
- `docs/assets/app.js` draws the page.

The site is plain HTML, CSS and JavaScript with no framework, no tracking and no request to any other site.

## The name

Dir' is Arabic for what a fighter wears or carries for protection. Here it is what you put in front of the plant.

## Sources

- National Cybersecurity Authority, Operational Technology Cybersecurity Controls (OTCC-1:2022): https://nca.gov.sa/otcc_en.pdf
- National Cybersecurity Authority, Essential Cybersecurity Controls (ECC-2:2024)
- National Cybersecurity Authority, Classification Schedule of Cybersecurity Violations and Corresponding Penalties (October 2026)
- National Cybersecurity Authority, National Cryptographic Standards (NCS-2:2026)
- NIST SP 800-82 Rev 3, Guide to Operational Technology Security
- NIST SP 800-61 Rev 3, Incident Response Recommendations and Considerations
- ISA/IEC 62443 series for industrial automation and control systems security
- MITRE ATT&CK for ICS

## Limits

The plant is fictional and stands for no real facility. The attack paths carry no operational detail that could help an attacker. Dir' is independent work for learning: it is not affiliated with or endorsed by the National Cybersecurity Authority, and it does not replace the official controls. See [NOTICE.md](NOTICE.md).

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Dir' is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Every defense in the plant is tied to its control in the Saudi document for operational technology, the one readers map in Exercise 14.2. If the document is revised, the plant and the exercise are revised with it. It adds:

- The Saudi controls for operational technology, with every defense in the plant tied to the ones it answers (chapter 4, Laws, Regulations, and Standards)
- An exercise in spending 70 points when all the defenses together cost 133 (chapter 5, Principles of Security Engineering and Risk)
- A whole desalination plant to practice on, from the sea intake to the water that leaves for the network (chapter 14, Critical Infrastructure and Operational Technology)
- A response playbook for each attack, from preparation to the lessons learned (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://dir.3li.info/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

درع ميدان سيبراني لمحطة تحلية افتراضية في السعودية، يتدرب فيه من يحمي أنظمة التحكم الصناعية على صد الهجمات من غير أن يمس محطة حقيقية.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

كل دفاع في المحطة مربوط بضابطه في وثيقة الهيئة للأنظمة التشغيلية، فإذا عدلت الوثيقة عرف ما يتغير في المحطة وفي دراسة الحالة عن محطة التحلية في الكتاب.

- تمرين على صرف ميزانية من 70 نقطة، وثمن الدفاعات كلها 133 (الفصل 3، إدارة المخاطر)
- محطة تحلية كاملة يطبق عليها القارئ ما تعلمه، من مأخذ البحر إلى الماء الخارج إلى الشبكة (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)
- ضوابط الهيئة الوطنية للأمن السيبراني للأنظمة التشغيلية، وكل دفاع في المحطة مربوط بما يقابله منها (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)
- دليل استجابة لكل هجوم يبدأ بالاستعداد وينتهي بالدروس المستفادة (الفصل 15، الاستجابة للحوادث والتحقيق الرقمي)

في [صفحة عن الأداة](https://dir.3li.info/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT. See [LICENSE](LICENSE).

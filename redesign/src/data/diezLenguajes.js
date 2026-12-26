// El mismo programa pequeño, pedido a un agente en los diez lenguajes que más vas a ver, y
// ejecutado de verdad con cinco pruebas: las filas normales, un archivo hecho en Windows, una
// categoría con coma, sin el archivo y en un ordenador en español.
//
// `veces` son las correcciones que hicieron falta hasta que pasó las cinco, con Haiku 5.5 y
// con Sonnet 5.6. El `codigo` es un trozo seguido de lo que contestó Sonnet, sin tocar; la
// numeración es la de su archivo (`desde`) y `marca` son las líneas de las que habla
// `revisa`. Con una sola respuesta por casilla, esto dice qué mirar, no qué modelo es mejor.
export const PEDIDO = {
  fecha: '2026-12-26',
  modelos: ['Claude Haiku 5.5', 'Claude Sonnet 5.6'],
  // SQL se pidió de otra forma, porque ahí no hay archivo que leer.
  es: {
    todos: 'Hazme un programa en {lenguaje} que lea el archivo gastos.csv, con dos columnas, categoria e importe, y escriba el total de cada categoría, de mayor a menor. Que sea un solo archivo y sin instalar nada.',
    SQL: 'Tengo una tabla gastos con dos columnas, categoria e importe. Escríbeme la consulta que saca el total de cada categoría, de mayor a menor.',
  },
  en: {
    todos: 'Write me a program in {lenguaje} that reads the file expenses.csv, with two columns, category and amount, and prints the total for each category, from highest to lowest. Keep it to one file and nothing to install.',
    SQL: 'I have a table called expenses with two columns, category and amount. Write me the query that gets the total for each category, from highest to lowest.',
  },
}

export const DIEZ = [
  {
    nombre: 'JavaScript',
    veces: { es: [0, 0], en: [0, 0] },
    sirve: {
      es: 'Para que una web haga cosas: botones, formularios, menús.',
      en: 'Makes a web page do things: buttons, forms, menus.',
    },
    revisa: {
      es: 'No falló nada. Pruébalo con tu Excel: en español separa con punto y coma, y esta línea lo tiene en cuenta.',
      en: 'Nothing failed. Look at what it does with a row it cannot read: this one says which line it skipped.',
    },
    codigo: {
      es: { archivo: 'gastos.js', desde: 43, marca: [52], texto: `let contenido;
try {
  contenido = fs.readFileSync(archivo, "utf8").replace(/^\\uFEFF/, "");
} catch (error) {
  console.error(\`No se pudo leer \${archivo}: \${error.message}\`);
  process.exit(1);
}

const lineas = contenido.split(/\\r?\\n/);
const sep = lineas[0].includes(";") ? ";" : ",";
const cabecera = separar(lineas[0], sep).map((c) => c.toLowerCase());` },
      en: { archivo: 'expenses.js', desde: 38, marca: [43], texto: `const [category, amount] = parseLine(line);
const value = amount ? Number(amount) : NaN;

if (!Number.isFinite(value)) {
  // The first line is normally the header, so skip it silently
  if (index > 0) console.warn(\`Skipping line \${index + 1}: \${line}\`);
  return;
}

totals.set(category, (totals.get(category) || 0) + Math.round(value * 100));` },
    },
  },
  {
    nombre: 'TypeScript',
    veces: { es: [2, 2], en: [2, 2] },
    sirve: {
      es: 'JavaScript con avisos: te enseña muchos errores antes de abrir la web.',
      en: 'JavaScript with warnings: it shows many mistakes before you open the site.',
    },
    revisa: {
      es: 'Ejecútalo una vez sin el archivo. Las cuatro respuestas soltaban el error técnico entero en vez de decir que faltaba.',
      en: 'Run it once without the file. All four answers dumped the raw error instead of saying it was missing.',
    },
    codigo: {
      es: { archivo: 'gastos.ts', desde: 6, marca: [12, 13], texto: `let contenido: string;
try {
  contenido = readFileSync(archivo, "utf8");
} catch (error) {
  const { code, message } = error as NodeJS.ErrnoException;
  console.error(
    code === "ENOENT"
      ? \`No se encuentra el archivo "\${archivo}".\`
      : \`No se puede leer el archivo "\${archivo}": \${message}\`,
  );
  process.exit(1);
}` },
      en: { archivo: 'expenses.ts', desde: 3, marca: [9, 10], texto: `let text: string;
try {
  text = readFileSync("expenses.csv", "utf8").replace(/^\\uFEFF/, "");
} catch (error) {
  const { code, message } = error as NodeJS.ErrnoException;
  console.error(
    code === "ENOENT"
      ? \`Can't find expenses.csv in \${process.cwd()}\`
      : \`Can't read expenses.csv: \${message}\`
  );
  process.exit(1);
}` },
    },
  },
  {
    nombre: 'Python',
    veces: { es: [2, 0], en: [2, 0] },
    sirve: {
      es: 'Para datos, para automatizar lo pesado y para casi todo lo de IA.',
      en: 'For data, for automating dull work and for most things AI.',
    },
    revisa: {
      es: 'Ejecútalo sin el archivo: las dos respuestas de Haiku soltaban un `Traceback`, el error técnico entero.',
      en: 'Run it without the file: both Haiku answers printed a `Traceback`, the whole raw error.',
    },
    codigo: {
      es: { archivo: 'gastos.py', desde: 41, marca: [44, 45], texto: `def main():
    try:
        totales = sumar("gastos.csv")
    except FileNotFoundError:
        sys.exit("No encuentro gastos.csv en la carpeta actual.")
    except UnicodeDecodeError:
        sys.exit("Guarda gastos.csv con codificación UTF-8.")

    for categoria, total in sorted(totales.items(), key=lambda x: x[1], reverse=True):
        print(f"{categoria:<20} {total:>12.2f}")` },
      en: { archivo: 'expenses.py', desde: 28, marca: [29, 30], texto: `            totals[category] += amount
except FileNotFoundError:
    sys.exit(f"File not found: {path}")

if not totals:
    print("No expenses found.")
    return

width = max(len(category) for category in totals)
for category, total in sorted(totals.items(), key=lambda item: item[1], reverse=True):
    print(f"{category:<{width}}  {total:>12.2f}")` },
    },
  },
  {
    nombre: 'Java',
    veces: { es: [2, 0], en: [3, 0] },
    sirve: {
      es: 'Para programas de empresa que tienen que durar años.',
      en: 'For company software that has to last for years.',
    },
    revisa: {
      es: 'Mete una categoría con coma, como «Comida, bebida»: las dos respuestas de Haiku dejaban esa fila fuera del total.',
      en: 'Add a category with a comma, like "Food, drinks": both Haiku answers left that row out of the total.',
    },
    codigo: {
      es: { archivo: 'Gastos.java', desde: 64, marca: [65, 66], texto: `for (char c : linea.toCharArray()) {
    if (c == '"') {
        entreComillas = !entreComillas;
    } else if (c == separador && !entreComillas) {
        campos.add(campo.toString().trim());
        campo.setLength(0);
    } else {
        campo.append(c);
    }
}
campos.add(campo.toString().trim());
return campos;` },
      en: { archivo: 'ExpenseTotals.java', desde: 21, marca: [26, 27], texto: `for (int i = 0; i < lines.size(); i++) {
    String line = lines.get(i);
    if (i == 0) line = line.replace("\\uFEFF", ""); // byte order mark added by Excel
    if (line.isBlank()) continue;

    // Split at the last comma, so a category may itself contain commas
    int comma = line.lastIndexOf(',');
    try {
        if (comma < 0) throw new NumberFormatException();
        String category = unquote(line.substring(0, comma));
        BigDecimal amount = new BigDecimal(unquote(line.substring(comma + 1)));
        totals.merge(category, amount, BigDecimal::add);` },
    },
  },
  {
    nombre: 'C#',
    veces: { es: [0, 0], en: [2, 0] },
    sirve: {
      es: 'Para programas de Windows, juegos con Unity y servidores.',
      en: 'For Windows programs, Unity games and servers.',
    },
    revisa: {
      es: 'Mete una categoría con coma: una respuesta la perdía y otra la enseñaba con las comillas puestas.',
      en: 'Add a category with a comma: one answer lost it and another printed it with the quotes still on.',
    },
    codigo: {
      es: { archivo: 'Gastos.cs', desde: 73, marca: [75], texto: `        else entreComillas = !entreComillas;
    }
    else if (c == separador && !entreComillas)
    {
        campos.Add(actual.ToString().Trim());
        actual.Clear();
    }
    else actual.Append(c);
}
campos.Add(actual.ToString().Trim());
return campos;` },
      en: { archivo: 'expenses.cs', desde: 22, marca: [22, 23], texto: `// Split at the last comma, so a category such as "Food, drinks" stays whole.
var comma = line.LastIndexOf(',');
var amountText = line[(comma + 1)..].Trim().Trim('"');

if (comma < 0 || !decimal.TryParse(amountText, NumberStyles.Number,
                                   CultureInfo.InvariantCulture, out var amount))
{
    // The first line is normally the header, so skip it quietly.
    if (lineNumber > 1)
        Console.Error.WriteLine($"Skipping line {lineNumber}: {line}");
    continue;
}` },
    },
  },
  {
    nombre: 'PHP',
    veces: { es: [0, 0], en: [0, 0] },
    sirve: {
      es: 'Para webs con servidor. WordPress está hecho con él.',
      en: 'For sites with a server. WordPress is made with it.',
    },
    revisa: {
      es: 'Si la pantalla se llena de avisos `Deprecated`, los totales están bien, pero pide que los quite. Aquí lo hace el último hueco de `fgetcsv`.',
      en: 'If the screen fills with `Deprecated` notices the totals are right, but ask for them to go. Here the last argument of `fgetcsv` does it.',
    },
    codigo: {
      es: { archivo: 'gastos.php', desde: 13, marca: [16], texto: `$totales = [];
$linea = 0;

while (($fila = fgetcsv($f, null, $separador, '"', '')) !== false) {
    $linea++;

    if ($fila === [null]) {
        continue; // línea vacía
    }

    $categoria = trim($fila[0]);` },
      en: { archivo: 'expenses.php', desde: 10, marca: [13], texto: `$totals = [];   // category => total in cents, to avoid floating-point drift
$line = 0;

while (($row = fgetcsv($handle, null, ',', '"', '')) !== false) {
    $line++;

    if ($row === [null]) {
        continue;   // blank line
    }

    $category = trim($row[0]);
    $amount = trim($row[1] ?? '');` },
    },
  },
  {
    nombre: 'SQL',
    veces: { es: [1, 1], en: [1, 1] },
    sirve: {
      es: 'Para preguntarle cosas a una base de datos.',
      en: 'For asking a database questions.',
    },
    revisa: {
      es: 'Mira cómo están escritos tus datos: en las cuatro respuestas, «Comida» y «comida\u00a0» salían como dos categorías hasta que lo pedimos.',
      en: 'Check how your data is written: in all four answers "Food" and "food\u00a0" came out as two categories until we asked.',
    },
    codigo: {
      es: { archivo: 'gastos.sql', desde: 1, marca: [1], texto: `SELECT LOWER(TRIM(categoria)) AS categoria_normalizada, SUM(importe) AS total
FROM gastos
GROUP BY LOWER(TRIM(categoria))
ORDER BY total DESC;` },
      en: { archivo: 'expenses.sql', desde: 1, marca: [1], texto: `SELECT LOWER(TRIM(category)) AS category_name, SUM(amount) AS total
FROM expenses
GROUP BY LOWER(TRIM(category))
ORDER BY total DESC;` },
    },
  },
  {
    nombre: 'Kotlin',
    veces: { es: [2, 2], en: [0, 0] },
    sirve: {
      es: 'Para apps de Android.',
      en: 'For Android apps.',
    },
    revisa: {
      es: 'Mete una categoría con coma: las dos respuestas en español la perdían.',
      en: 'Add a category with a comma: it is what broke both answers when we asked in Spanish.',
    },
    codigo: {
      es: { archivo: 'Gastos.kt', desde: 20, marca: [20], texto: `// Primer campo entre comillas (puede contener el separador) o sin comillas
val campos = Regex("""\\s*(?:"((?:[^"]|"")*)"\\s*|([^$separador]*))$separador(.*)""")
    .matchEntire(linea)
val categoria = campos
    ?.let { it.groups[1]?.value?.replace("\\"\\"", "\\"") ?: it.groupValues[2] }
    .orEmpty()
    .trim()
val importe = campos?.groupValues?.get(3).orEmpty()
    .trim().trim('"')
    .replace(',', '.')
    .toBigDecimalOrNull()` },
      en: { archivo: 'Expenses.kt', desde: 14, marca: [18, 19], texto: `file.readLines().forEachIndexed { index, rawLine ->
    val line = rawLine.removePrefix("\\uFEFF").trim()
    if (line.isEmpty()) return@forEachIndexed

    // Split at the last comma, so a quoted category may contain commas
    val category = unquote(line.substringBeforeLast(',', ""))
    val amount = unquote(line.substringAfterLast(',')).toBigDecimalOrNull()

    if (category.isEmpty() || amount == null) {
        // The first line is normally the header, so skip it quietly` },
    },
  },
  {
    nombre: 'Go',
    veces: { es: [0, 0], en: [0, 0] },
    sirve: {
      es: 'Para servidores y programas de terminal que van en un solo archivo.',
      en: 'For servers and terminal tools that ship as a single file.',
    },
    revisa: {
      es: 'No falló nada. Sin el archivo, el aviso sale técnico y en inglés: si es para otras personas, pide una frase normal.',
      en: 'Nothing failed. Without the file the message is technical: if other people will use it, ask for a plain sentence.',
    },
    codigo: {
      es: { archivo: 'gastos.go', desde: 14, marca: [16], texto: `func main() {
    if err := run("gastos.csv"); err != nil {
        fmt.Fprintln(os.Stderr, "error:", err)
        os.Exit(1)
    }
}

func run(path string) error {
    data, err := os.ReadFile(path)
    if err != nil {
        return err
    }` },
      en: { archivo: 'expenses.go', desde: 16, marca: [20, 21], texto: `func main() {
    log.SetFlags(0)

    f, err := os.Open("expenses.csv")
    if err != nil {
        log.Fatal(err)
    }
    defer f.Close()

    r := csv.NewReader(f)
    r.FieldsPerRecord = 2
    r.TrimLeadingSpace = true` },
    },
  },
  {
    nombre: 'Bash / Shell',
    veces: { es: [3, 2], en: [3, 1] },
    sirve: {
      es: 'Para encadenar órdenes de la terminal en un archivo.',
      en: 'For chaining terminal commands in one file.',
    },
    revisa: {
      es: 'El que más falla. En un Linux en español, las dos de Haiku leían 12.50 como 12 y daban totales falsos sin avisar. Esta línea lo evita.',
      en: 'The one that fails most. On a Linux set to Spanish both Haiku answers read 12.50 as 12 and gave wrong totals with no warning. This line prevents it.',
    },
    codigo: {
      es: { archivo: 'gastos.sh', desde: 3, marca: [4], texto: `set -euo pipefail
export LC_ALL=C   # punto como separador decimal

archivo="\${1:-gastos.csv}"

if [[ ! -r "$archivo" ]]; then
    echo "Error: no se puede leer '$archivo'" >&2
    exit 1
fi` },
      en: { archivo: 'expenses.sh', desde: 5, marca: [6], texto: `set -euo pipefail
export LC_ALL=C   # use "." as the decimal separator

file="\${1:-expenses.csv}"

if [[ ! -r "$file" ]]; then
    echo "Error: cannot read '$file'" >&2
    exit 1
fi` },
    },
  },
]

// La petición tal como se hizo, para la ficha de cada uno.
export const pedidoDe = (d, lang) => PEDIDO[lang][d.nombre] ?? PEDIDO[lang].todos.replace('{lenguaje}', d.nombre)

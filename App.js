import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
  Platform,
} from "react-native";

// ---------- helpers ----------
function formatDate(dateStr) {
  if (!dateStr) return "";
  return dateStr;
}

function formatDateInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2");
}

function parseDateBR(dateStr) {
  const [d, m, y] = dateStr.split("/");
  return new Date(`${y}-${m}-${d}T00:00:00`);
}

function formatCPF(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

// NOVO: formata telefone no padrão (XX) XXXXX-XXXX
function formatTelefone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
  return digits
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

// Horários disponíveis na grade
const HORARIOS = [
  "08:00", "08:30", "09:00", "09:30",
  "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30",
];

// ---------- OptionSelector ----------
function OptionSelector({ label, options, value, onChange }) {
  return (
    <View style={styles.optionGroup}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.optionRow}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.optionBtn, value === opt.value && styles.optionBtnActive]}
            onPress={() => onChange(opt.value)}
            activeOpacity={0.8}
          >
            <Text style={[styles.optionBtnText, value === opt.value && styles.optionBtnTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ---------- TELA INICIAL ----------
function WelcomeScreen({ onNavigate }) {
  return (
    <View style={welcome.container}>
      <View style={welcome.bgCircle1} />
      <View style={welcome.bgCircle2} />
      <View style={welcome.bgCircle3} />

      <ScrollView contentContainerStyle={welcome.scroll} showsVerticalScrollIndicator={false}>
        <View style={welcome.logoArea}>
          <View style={welcome.logoIcon}>
            <Text style={welcome.logoEmoji}>🧠</Text>
          </View>
          <Text style={welcome.brand}>Clínica Psi</Text>
          <View style={welcome.brandLine} />
          <Text style={welcome.tagline}>Cuidando da sua saúde mental</Text>
        </View>

        <View style={welcome.cardsArea}>
          <TouchableOpacity
            style={welcome.card}
            onPress={() => onNavigate("login")}
            activeOpacity={0.88}
          >
            <View style={[welcome.cardIconCircle, { backgroundColor: "#1e6db5" }]}>
              <Text style={welcome.cardIcon}>🔑</Text>
            </View>
            <View style={welcome.cardText}>
              <Text style={welcome.cardTitle}>Entrar</Text>
              <Text style={welcome.cardDesc}>Acesse sua conta e gerencie seus agendamentos</Text>
            </View>
            <View style={welcome.cardArrow}>
              <Text style={welcome.cardArrowText}>→</Text>
            </View>
          </TouchableOpacity>

          <View style={welcome.divider}>
            <View style={welcome.dividerLine} />
            <Text style={welcome.dividerText}>ou</Text>
            <View style={welcome.dividerLine} />
          </View>

          <TouchableOpacity
            style={[welcome.card, welcome.cardOutline]}
            onPress={() => onNavigate("cadastro")}
            activeOpacity={0.88}
          >
            <View style={[welcome.cardIconCircle, { backgroundColor: "#e8f4fe" }]}>
              <Text style={welcome.cardIcon}>📋</Text>
            </View>
            <View style={welcome.cardText}>
              <Text style={[welcome.cardTitle, { color: "#1e6db5" }]}>Cadastrar</Text>
              <Text style={welcome.cardDesc}>Crie sua conta e agende sua primeira consulta</Text>
            </View>
            <View style={[welcome.cardArrow, { backgroundColor: "#e8f4fe" }]}>
              <Text style={[welcome.cardArrowText, { color: "#1e6db5" }]}>→</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={welcome.footer}>Psicologia · Psiquiatria · Bem-estar</Text>
      </ScrollView>
    </View>
  );
}

// ---------- TELA DE LOGIN ----------
function LoginScreen({ onBack, onNavigate }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");

  function handleLogin() {
    if (!email.trim() || !senha.trim()) {
      setError("Preencha e-mail e senha.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("E-mail inválido.");
      return;
    }
    setError("");
    onNavigate("agendamento");
  }

  return (
    <View style={login.container}>
      <View style={login.bgCircle1} />
      <View style={login.bgCircle2} />

      <ScrollView contentContainerStyle={login.scroll} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={login.backBtn} onPress={onBack} activeOpacity={0.7}>
          <Text style={login.backText}>← Voltar</Text>
        </TouchableOpacity>

        <View style={login.header}>
          <View style={login.iconWrap}>
            <Text style={login.iconEmoji}>🔑</Text>
          </View>
          <Text style={login.title}>Bem-vindo de volta</Text>
          <Text style={login.subtitle}>Entre na sua conta para continuar</Text>
        </View>

        <View style={login.card}>
          <View style={styles.field}>
            <Text style={styles.label}>E-MAIL</Text>
            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor="#a0b4c8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={[styles.field, { marginTop: 14 }]}>
            <Text style={styles.label}>SENHA</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#a0b4c8"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={login.forgotBtn}>
            <Text style={login.forgotText}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          {!!error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          )}

          <TouchableOpacity style={styles.btn} onPress={handleLogin} activeOpacity={0.85}>
            <Text style={styles.btnText}>Entrar</Text>
          </TouchableOpacity>

          <View style={login.registerRow}>
            <Text style={login.registerText}>Não tem conta? </Text>
            <TouchableOpacity onPress={() => onNavigate("cadastro")}>
              <Text style={login.registerLink}>Cadastre-se</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ---------- TELA DE CADASTRO ----------
function CadastroScreen({ onBack, onNavigate }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState(""); // NOVO
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleCpfChange(text) {
    setCpf(formatCPF(text));
  }

  // NOVO: handler do telefone
  function handleTelefoneChange(text) {
    setTelefone(formatTelefone(text));
  }

  function handleCadastro() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      setError("Preencha todos os campos obrigatórios.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("E-mail inválido.");
      return;
    }
    if (cpf && cpf.replace(/\D/g, "").length !== 11) {
      setError("CPF inválido. Informe os 11 dígitos.");
      return;
    }
    // NOVO: validação do telefone
    if (telefone && telefone.replace(/\D/g, "").length < 10) {
      setError("Telefone inválido.");
      return;
    }
    if (senha.length < 6) {
      setError("A senha deve ter ao menos 6 caracteres.");
      return;
    }
    if (senha !== confirmar) {
      setError("As senhas não coincidem.");
      return;
    }
    setError("");
    setSuccess(true);
    setTimeout(() => onNavigate("agendamento"), 1500);
  }

  return (
    <View style={cad.container}>
      <View style={cad.bgCircle1} />
      <View style={cad.bgCircle2} />

      <ScrollView contentContainerStyle={cad.scroll} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={login.backBtn} onPress={onBack} activeOpacity={0.7}>
          <Text style={login.backText}>← Voltar</Text>
        </TouchableOpacity>

        <View style={cad.header}>
          <View style={cad.iconWrap}>
            <Text style={cad.iconEmoji}>📋</Text>
          </View>
          <Text style={cad.title}>Criar conta</Text>
          <Text style={cad.subtitle}>Preencha seus dados para se cadastrar</Text>
        </View>

        <View style={cad.card}>
          <View style={styles.field}>
            <Text style={styles.label}>NOME COMPLETO *</Text>
            <TextInput
              style={styles.input}
              placeholder="Seu nome completo"
              placeholderTextColor="#a0b4c8"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={[styles.field, { marginTop: 14 }]}>
            <Text style={styles.label}>E-MAIL *</Text>
            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor="#a0b4c8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* CPF e TELEFONE lado a lado */}
          <View style={[styles.row, { marginTop: 14 }]}>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>CPF</Text>
              <TextInput
                style={styles.input}
                placeholder="000.000.000-00"
                placeholderTextColor="#a0b4c8"
                value={cpf}
                onChangeText={handleCpfChange}
                keyboardType="numeric"
              />
            </View>
            <View style={{ width: 12 }} />
            {/* NOVO: campo telefone */}
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>TELEFONE</Text>
              <TextInput
                style={styles.input}
                placeholder="(00) 00000-0000"
                placeholderTextColor="#a0b4c8"
                value={telefone}
                onChangeText={handleTelefoneChange}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={[styles.field, { marginTop: 14 }]}>
            <Text style={styles.label}>SENHA *</Text>
            <TextInput
              style={styles.input}
              placeholder="Mínimo 6 caracteres"
              placeholderTextColor="#a0b4c8"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>

          <View style={[styles.field, { marginTop: 14 }]}>
            <Text style={styles.label}>CONFIRMAR SENHA *</Text>
            <TextInput
              style={styles.input}
              placeholder="Repita sua senha"
              placeholderTextColor="#a0b4c8"
              value={confirmar}
              onChangeText={setConfirmar}
              secureTextEntry
            />
          </View>

          {!!error && (
            <View style={[styles.errorBox, { marginTop: 14 }]}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          )}

          {success && (
            <View style={[styles.successBox, { marginTop: 14 }]}>
              <Text style={styles.successText}>✅ Cadastro realizado! Redirecionando...</Text>
            </View>
          )}

          <TouchableOpacity style={[styles.btn, { marginTop: 20 }]} onPress={handleCadastro} activeOpacity={0.85}>
            <Text style={styles.btnText}>Criar Conta</Text>
          </TouchableOpacity>

          <View style={login.registerRow}>
            <Text style={login.registerText}>Já tem conta? </Text>
            <TouchableOpacity onPress={() => onNavigate("login")}>
              <Text style={login.registerLink}>Entrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ---------- COMPONENTE: GRADE DE HORÁRIOS ----------
function TimeGrid({ data, appointments, selectedHora, onSelect }) {
  // Horários já ocupados nessa data
  const takenTimes = appointments
    .filter((a) => a.data === data)
    .map((a) => a.hora);

  if (!data || !/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
    return (
      <Text style={timeGrid.hint}>
        Informe a data para ver os horários disponíveis.
      </Text>
    );
  }

  return (
    <View style={timeGrid.grid}>
      {HORARIOS.map((t) => {
        const isTaken = takenTimes.includes(t);
        const isActive = selectedHora === t && !isTaken;
        return (
          <TouchableOpacity
            key={t}
            disabled={isTaken}
            onPress={() => !isTaken && onSelect(t)}
            activeOpacity={0.75}
            style={[
              timeGrid.btn,
              isActive && timeGrid.btnActive,
              isTaken && timeGrid.btnTaken,
            ]}
          >
            <Text
              style={[
                timeGrid.btnText,
                isActive && timeGrid.btnTextActive,
                isTaken && timeGrid.btnTextTaken,
              ]}
            >
              {t}
            </Text>
            {isTaken && (
              <Text style={timeGrid.takenLabel}>ocupado</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ---------- TELA DE AGENDAMENTO ----------
function AgendamentoScreen({ onBack }) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [temPlano, setTemPlano] = useState(false);
  const [operadora, setOperadora] = useState("");
  const [numeroCarteirinha, setNumeroCarteirinha] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState(""); // agora controlado pela grade
  const [consulta, setConsulta] = useState("psicologica");
  const [psicologo, setPsicologo] = useState("thiago");
  const [error, setError] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [lastBooked, setLastBooked] = useState(null);

  function handleCpfChange(text) { setCpf(formatCPF(text)); }
  function handleDataChange(text) {
    setData(formatDateInput(text));
    setHora(""); // limpa hora ao trocar data
  }

  function validate() {
    if (!nome.trim() || !data || !hora) {
      setError("Por favor, informe nome, data e selecione um horário.");
      return false;
    }
    if (cpf && cpf.replace(/\D/g, "").length !== 11) {
      setError("CPF inválido. Informe os 11 dígitos.");
      return false;
    }
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
      setError("Formato de data inválido. Use DD/MM/AAAA.");
      return false;
    }
    const now = new Date();
    const chosen = parseDateBR(data);
    if (isNaN(chosen.getTime())) { setError("Data inválida."); return false; }
    if (chosen < now) { setError("A data deve ser no futuro."); return false; }

    // Verificação extra: horário ainda disponível
    const takenTimes = appointments.filter((a) => a.data === data).map((a) => a.hora);
    if (takenTimes.includes(hora)) {
      setError("Este horário já está ocupado. Escolha outro.");
      return false;
    }

    setError("");
    return true;
  }

  function handleSubmit() {
    if (!validate()) return;
    const appt = { nome: nome.trim(), cpf, temPlano, operadora, data, hora, tipo: consulta, psicologo };
    setAppointments((prev) => [...prev, appt]);
    setLastBooked(appt);
    setNome(""); setCpf(""); setTemPlano(false); setOperadora(""); setNumeroCarteirinha("");
    setData(""); setHora(""); setConsulta("psicologica"); setPsicologo("thiago");
  }

  const tipoLabel = (t) => t === "psicologica" ? "Psicológica" : "Psiquiátrica";
  const psicologoLabel = (p) => ({
    thiago: "Dr. Thiago Palheiro",
    erik: "Dr. Erik",
    joao: "Dr. João",
    bruno: "Dr. Bruno",
  }[p] || p);

  const operadoraOptions = [
    { value: "unimed", label: "Unimed" }, { value: "amil", label: "Amil" },
    { value: "bradesco", label: "Bradesco" }, { value: "sulamerica", label: "SulAmérica" },
    { value: "hapvida", label: "Hapvida" }, { value: "notredame", label: "Notre Dame" },
    { value: "porto", label: "Porto Seguro" }, { value: "outro", label: "Outro" },
  ];

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity style={agd.backBtn} onPress={onBack} activeOpacity={0.7}>
        <Text style={agd.backText}>← Sair</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Clínica Psi</Text>
        <Text style={styles.headerSubtitle}>Agende sua consulta de forma rápida e fácil</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardHeaderEmoji}>🧠</Text>
          <View>
            <Text style={styles.cardHeaderTitle}>Agendamento</Text>
            <Text style={styles.cardHeaderSub}>Consulta psicológica ou psiquiátrica</Text>
          </View>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.field}>
            <Text style={styles.label}>NOME COMPLETO</Text>
            <TextInput style={styles.input} placeholder="Seu nome completo" placeholderTextColor="#a0b4c8" value={nome} onChangeText={setNome} />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>CPF</Text>
            <TextInput style={styles.input} placeholder="000.000.000-00" placeholderTextColor="#a0b4c8" value={cpf} onChangeText={handleCpfChange} keyboardType="numeric" />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>PLANO DE SAÚDE</Text>
            <View style={styles.switchRow}>
              <Switch value={temPlano} onValueChange={setTemPlano} trackColor={{ false: "#d5e3f0", true: "#3a8fd4" }} thumbColor={temPlano ? "#1e6db5" : "#f0f6fc"} />
              <Text style={styles.switchLabel}>{temPlano ? "Possui plano de saúde" : "Sem plano de saúde"}</Text>
            </View>
            {temPlano && (
              <View style={styles.planoBox}>
                <OptionSelector label="OPERADORA" options={operadoraOptions} value={operadora} onChange={setOperadora} />
                <View style={[styles.field, { marginTop: 12 }]}>
                  <Text style={styles.label}>Nº DA CARTEIRINHA</Text>
                  <TextInput style={styles.input} placeholder="Ex: 0012345678901" placeholderTextColor="#a0b4c8" value={numeroCarteirinha} onChangeText={setNumeroCarteirinha} keyboardType="numeric" />
                </View>
              </View>
            )}
          </View>

          {/* DATA */}
          <View style={styles.field}>
            <Text style={styles.label}>DATA</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#a0b4c8"
              value={data}
              onChangeText={handleDataChange}
              keyboardType="numeric"
            />
          </View>

          {/* GRADE DE HORÁRIOS — substitui o campo de texto */}
          <View style={styles.field}>
            <Text style={styles.label}>HORÁRIO</Text>
            <TimeGrid
              data={data}
              appointments={appointments}
              selectedHora={hora}
              onSelect={setHora}
            />
          </View>

          <OptionSelector
            label="TIPO DE CONSULTA"
            options={[
              { value: "psicologica", label: "Psicológica" },
              { value: "psiquiatrica", label: "Psiquiátrica" },
            ]}
            value={consulta}
            onChange={setConsulta}
          />
          <OptionSelector
            label="PSICÓLOGO"
            options={[
              { value: "thiago", label: "Dr. Thiago" },
              { value: "erik", label: "Dr. Erik" },
              { value: "joao", label: "Dr. João" },
              { value: "bruno", label: "Dr. Bruno" },
            ]}
            value={psicologo}
            onChange={setPsicologo}
          />

          {!!error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          )}
          {lastBooked && !error && (
            <View style={styles.successBox}>
              <Text style={styles.successText}>
                ✅ <Text style={{ fontWeight: "700" }}>{lastBooked.nome}</Text> agendado para{" "}
                {formatDate(lastBooked.data)} às {lastBooked.hora} — {tipoLabel(lastBooked.tipo)}
              </Text>
            </View>
          )}
          <TouchableOpacity style={styles.btn} onPress={handleSubmit} activeOpacity={0.85}>
            <Text style={styles.btnText}>Agendar Consulta</Text>
          </TouchableOpacity>
        </View>
      </View>

      {appointments.length > 0 && (
        <View style={styles.appointmentSection}>
          <Text style={styles.appointmentTitle}>Agendamentos ({appointments.length})</Text>
          {appointments.map((a, i) => (
            <View key={i} style={styles.apptItem}>
              <View>
                <Text style={styles.apptName}>{a.nome}</Text>
                <Text style={styles.apptSub}>
                  {formatDate(a.data)} às {a.hora}
                  {a.temPlano && a.operadora ? ` · ${a.operadora}` : ""}
                </Text>
                <Text style={styles.apptSub}>{psicologoLabel(a.psicologo)}</Text>
              </View>
              <View style={styles.apptBadge}>
                <Text style={styles.apptBadgeText}>{tipoLabel(a.tipo)}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

// ---------- ROOT / NAVEGAÇÃO ----------
export default function App() {
  const [screen, setScreen] = useState("welcome");

  const navigate = (s) => setScreen(s);
  const goBack = () => setScreen("welcome");

  if (screen === "welcome") return <WelcomeScreen onNavigate={navigate} />;
  if (screen === "login") return <LoginScreen onBack={goBack} onNavigate={navigate} />;
  if (screen === "cadastro") return <CadastroScreen onBack={goBack} onNavigate={navigate} />;
  if (screen === "agendamento") return <AgendamentoScreen onBack={goBack} />;
  return null;
}

// ---------- SHARED STYLES ----------
const BLUE = "#1e6db5";
const BG = "#5ba3d9";

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: BG },
  container: { paddingTop: 56, paddingBottom: 60, paddingHorizontal: 16, alignItems: "center" },
  header: { width: "100%", maxWidth: 600, backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 20, borderWidth: 1, borderColor: "rgba(255,255,255,0.3)", padding: 24, alignItems: "center", marginBottom: 20 },
  headerTitle: { fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 32, color: "#fff", fontWeight: "700", marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: "rgba(255,255,255,0.85)", textAlign: "center" },
  card: { width: "100%", maxWidth: 560, backgroundColor: "#fff", borderRadius: 20, overflow: "hidden", shadowColor: "#1a4a80", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10, marginBottom: 24 },
  cardHeader: { backgroundColor: BLUE, paddingVertical: 24, paddingHorizontal: 28, flexDirection: "row", alignItems: "center", gap: 14 },
  cardHeaderEmoji: { fontSize: 32, opacity: 0.8 },
  cardHeaderTitle: { fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 22, color: "#fff", fontWeight: "700", marginBottom: 2 },
  cardHeaderSub: { fontSize: 13, color: "rgba(255,255,255,0.78)" },
  cardBody: { padding: 24, gap: 18 },
  field: { gap: 6 },
  label: { fontSize: 11, fontWeight: "700", letterSpacing: 0.8, color: "#4a6080", textTransform: "uppercase" },
  input: { borderWidth: 1.5, borderColor: "#d5e3f0", borderRadius: 10, paddingVertical: 11, paddingHorizontal: 14, fontSize: 15, color: "#1a2d45", backgroundColor: "#f5f9fd" },
  row: { flexDirection: "row", alignItems: "flex-start" },
  switchRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8, paddingHorizontal: 12, borderWidth: 1.5, borderColor: "#d5e3f0", borderRadius: 10, backgroundColor: "#f5f9fd" },
  switchLabel: { fontSize: 15, color: "#1a2d45" },
  planoBox: { marginTop: 10, backgroundColor: "#f0f7fe", borderRadius: 10, borderWidth: 1.5, borderColor: "#c8dfef", padding: 14 },
  optionGroup: { gap: 6 },
  optionRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  optionBtn: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8, borderWidth: 1.5, borderColor: "#d5e3f0", backgroundColor: "#f5f9fd" },
  optionBtnActive: { backgroundColor: BLUE, borderColor: BLUE },
  optionBtnText: { fontSize: 13, color: "#4a6080", fontWeight: "500" },
  optionBtnTextActive: { color: "#fff", fontWeight: "700" },
  errorBox: { backgroundColor: "#fff0f0", borderWidth: 1, borderColor: "#f5c0c0", borderRadius: 10, padding: 12 },
  errorText: { color: "#c0392b", fontSize: 14 },
  successBox: { backgroundColor: "#eaf7ee", borderWidth: 1, borderColor: "#aedcc0", borderRadius: 10, padding: 12 },
  successText: { color: "#1e7d40", fontSize: 14, lineHeight: 20 },
  btn: { marginTop: 4, backgroundColor: BLUE, borderRadius: 12, paddingVertical: 15, alignItems: "center", shadowColor: BLUE, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 6 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.3 },
  appointmentSection: { width: "100%", maxWidth: 600 },
  appointmentTitle: { fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 20, color: "#fff", fontWeight: "700", marginBottom: 12 },
  apptItem: { backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 12, padding: 14, marginBottom: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center", shadowColor: "#1a4a80", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 3 },
  apptName: { fontSize: 15, fontWeight: "700", color: "#1a2d45", marginBottom: 2 },
  apptSub: { fontSize: 13, color: "#5a7a9a" },
  apptBadge: { backgroundColor: "#ddeef9", borderRadius: 999, paddingVertical: 4, paddingHorizontal: 10 },
  apptBadgeText: { fontSize: 12, fontWeight: "700", color: BLUE },
});

// ---------- TIME GRID STYLES ----------
const timeGrid = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 },
  hint: { fontSize: 13, color: "#7a9ab8", marginTop: 4 },
  btn: {
    width: "22%",
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#d5e3f0",
    backgroundColor: "#f5f9fd",
    alignItems: "center",
  },
  btnActive: { backgroundColor: BLUE, borderColor: BLUE },
  btnTaken: { backgroundColor: "#f0f0f0", borderColor: "#e0e0e0", opacity: 0.5 },
  btnText: { fontSize: 13, fontWeight: "500", color: "#4a6080" },
  btnTextActive: { color: "#fff", fontWeight: "700" },
  btnTextTaken: { color: "#aaa", textDecorationLine: "line-through" },
  takenLabel: { fontSize: 9, color: "#c0392b", marginTop: 1 },
});

// ---------- WELCOME STYLES ----------
const welcome = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a3a5c" },
  scroll: { flexGrow: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 24, paddingVertical: 60 },
  bgCircle1: { position: "absolute", top: -80, right: -80, width: 280, height: 280, borderRadius: 140, backgroundColor: "rgba(58,143,212,0.25)" },
  bgCircle2: { position: "absolute", bottom: -60, left: -60, width: 220, height: 220, borderRadius: 110, backgroundColor: "rgba(30,109,181,0.3)" },
  bgCircle3: { position: "absolute", top: "40%", left: "60%", width: 120, height: 120, borderRadius: 60, backgroundColor: "rgba(91,163,217,0.15)" },
  logoArea: { alignItems: "center", marginBottom: 48 },
  logoIcon: { width: 88, height: 88, borderRadius: 44, backgroundColor: "rgba(255,255,255,0.1)", borderWidth: 2, borderColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center", marginBottom: 20 },
  logoEmoji: { fontSize: 42 },
  brand: { fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 38, fontWeight: "700", color: "#fff", letterSpacing: 1, marginBottom: 10 },
  brandLine: { width: 48, height: 3, backgroundColor: "#3a8fd4", borderRadius: 2, marginBottom: 12 },
  tagline: { fontSize: 15, color: "rgba(255,255,255,0.65)", letterSpacing: 0.3 },
  cardsArea: { width: "100%", maxWidth: 420 },
  card: { backgroundColor: BLUE, borderRadius: 18, padding: 20, flexDirection: "row", alignItems: "center", gap: 16, shadowColor: "#0a2040", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 16, elevation: 12 },
  cardOutline: { backgroundColor: "#fff", marginTop: 0 },
  cardIconCircle: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  cardIcon: { fontSize: 24 },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: "800", color: "#fff", marginBottom: 3 },
  cardDesc: { fontSize: 12, color: "rgba(255,255,255,0.75)", lineHeight: 16 },
  cardArrow: { width: 34, height: 34, borderRadius: 17, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  cardArrowText: { fontSize: 18, color: "#fff", fontWeight: "700" },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 18, gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.15)" },
  dividerText: { fontSize: 13, color: "rgba(255,255,255,0.4)", fontWeight: "600" },
  footer: { marginTop: 44, fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: 1.5, textTransform: "uppercase" },
});

// ---------- LOGIN STYLES ----------
const login = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  scroll: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 56, paddingBottom: 60 },
  bgCircle1: { position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: 100, backgroundColor: "rgba(255,255,255,0.1)" },
  bgCircle2: { position: "absolute", bottom: 40, left: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: "rgba(255,255,255,0.08)" },
  backBtn: { marginBottom: 24 },
  backText: { fontSize: 15, color: "rgba(255,255,255,0.85)", fontWeight: "600" },
  header: { alignItems: "center", marginBottom: 32 },
  iconWrap: { width: 72, height: 72, borderRadius: 36, backgroundColor: "rgba(255,255,255,0.15)", borderWidth: 2, borderColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  iconEmoji: { fontSize: 34 },
  title: { fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 28, fontWeight: "700", color: "#fff", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "rgba(255,255,255,0.7)" },
  card: { backgroundColor: "#fff", borderRadius: 20, padding: 24, shadowColor: "#1a4a80", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10 },
  forgotBtn: { alignSelf: "flex-end", marginTop: 8, marginBottom: 4 },
  forgotText: { fontSize: 13, color: BLUE, fontWeight: "600" },
  registerRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  registerText: { fontSize: 14, color: "#5a7a9a" },
  registerLink: { fontSize: 14, color: BLUE, fontWeight: "700" },
});

// ---------- CADASTRO STYLES ----------
const cad = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2a7a5a" },
  scroll: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 56, paddingBottom: 60 },
  bgCircle1: { position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: 100, backgroundColor: "rgba(255,255,255,0.08)" },
  bgCircle2: { position: "absolute", bottom: 40, left: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: "rgba(255,255,255,0.06)" },
  header: { alignItems: "center", marginBottom: 32 },
  iconWrap: { width: 72, height: 72, borderRadius: 36, backgroundColor: "rgba(255,255,255,0.15)", borderWidth: 2, borderColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  iconEmoji: { fontSize: 34 },
  title: { fontFamily: Platform.OS === "ios" ? "Georgia" : "serif", fontSize: 28, fontWeight: "700", color: "#fff", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "rgba(255,255,255,0.7)" },
  card: { backgroundColor: "#fff", borderRadius: 20, padding: 24, shadowColor: "#0a3020", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10 },
});

// ---------- AGENDAMENTO BACK BUTTON STYLES ----------
const agd = StyleSheet.create({
  backBtn: { alignSelf: "flex-start", marginBottom: 16 },
  backText: { fontSize: 15, color: "rgba(255,255,255,0.85)", fontWeight: "600" },
});
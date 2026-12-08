import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FiKey,
  FiCheckCircle,
  FiXCircle,
  FiRefreshCw,
  FiTrash2,
  FiEye,
  FiEyeOff,
  FiCpu,
  FiShield,
  FiAlertCircle,
  FiLoader,
  FiArrowLeft,
} from "react-icons/fi";
import { ServerUrl } from "../App";

const PROVIDERS = [
  {
    id: "openai",
    name: "OpenAI",
    description: "Use GPT models for React component generation.",
    color: "#10A37F",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    description: "Use Gemini models for AI-powered components.",
    color: "#4285F4",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    description: "Access multiple AI models through one API.",
    color: "#8B5CF6",
  },
  {
    id: "claude",
    name: "Anthropic Claude",
    description: "Use Claude models for component generation.",
    color: "#D97757",
  },
];

const emptyProvider = {
  apiKey: "",
  selectedModel: "",
  models: [],
  configured: false,
  showKey: false,
  loadingModels: false,
  saving: false,
  testing: false,
  deleting: false,
  status: "",
  statusType: "",
};

function AISettings() {
  const navigate = useNavigate();

  const [providerData, setProviderData] = useState(() => {
    const initial = {};

    PROVIDERS.forEach((provider) => {
      initial[provider.id] = { ...emptyProvider };
    });

    return initial;
  });

  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const updateProvider = (providerId, updates) => {
    setProviderData((previous) => ({
      ...previous,
      [providerId]: {
        ...previous[providerId],
        ...updates,
      },
    }));
  };

  // Load saved provider information.
  const fetchProviders = async () => {
    try {
      setPageError("");

      const { data } = await axios.get(`${ServerUrl}/api/ai-keys`, {
        withCredentials: true,
      });

      const savedProviders = data.providers || {};

      setProviderData((previous) => {
        const updated = { ...previous };

        PROVIDERS.forEach((provider) => {
          const saved = savedProviders[provider.id] || {};

          updated[provider.id] = {
            ...updated[provider.id],
            configured: Boolean(saved.configured),
            selectedModel: saved.selectedModel || "",
            apiKey: "",
            status: "",
            statusType: "",
          };
        });

        return updated;
      });
    } catch (error) {
      console.error("Fetch AI providers error:", error);

      setPageError(
        error.response?.data?.message || "Unable to load AI provider settings.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  // Load available models.
  const loadModels = async (providerId) => {
    const current = providerData[providerId];

    if (!current.configured) {
      updateProvider(providerId, {
        status: "First save your API key, then load models.",
        statusType: "error",
      });
      return;
    }

    try {
      updateProvider(providerId, {
        loadingModels: true,
        status: "",
        statusType: "",
      });

      const { data } = await axios.get(
        `${ServerUrl}/api/ai-keys/${providerId}/models`,
        { withCredentials: true },
      );

      const models = data.models || [];

      updateProvider(providerId, {
        models,
        loadingModels: false,
      });

      if (!models.length) {
        updateProvider(providerId, {
          status: "No models available for this provider.",
          statusType: "error",
        });
      }
    } catch (error) {
      updateProvider(providerId, {
        loadingModels: false,
        status:
          error.response?.data?.message ||
          "Unable to load models. Check your saved API key.",
        statusType: "error",
      });
    }
  };

  // Save API key and selected model.
  const handleSave = async (providerId) => {
    const current = providerData[providerId];

    const apiKey = current.apiKey.trim();
    const model = current.selectedModel.trim();

    if (!apiKey && !current.configured && !model) {
      updateProvider(providerId, {
        status: "Please enter your API key.",
        statusType: "error",
      });
      return;
    }

    if (!apiKey && !model) {
      updateProvider(providerId, {
        status: "Enter an API key or select a model.",
        statusType: "error",
      });
      return;
    }

    try {
      updateProvider(providerId, {
        saving: true,
        status: "",
        statusType: "",
      });

      const payload = {};

      if (apiKey) {
        payload.apiKey = apiKey;
      }

      if (model) {
        payload.model = model;
      }

      await axios.put(`${ServerUrl}/api/ai-keys/${providerId}`, payload, {
        withCredentials: true,
      });

      // Clear API key from frontend state.
      updateProvider(providerId, {
        apiKey: "",
        configured: true,
        saving: false,
        status: model
          ? "API configuration saved successfully."
          : "API key saved! Loading available models...",
        statusType: "success",
      });

      // If only API key was saved, load models automatically.
      if (!model) {
        try {
          updateProvider(providerId, {
            loadingModels: true,
          });

          const { data } = await axios.get(
            `${ServerUrl}/api/ai-keys/${providerId}/models`,
            { withCredentials: true },
          );

          const models = data.models || [];

          updateProvider(providerId, {
            models,
            loadingModels: false,
            status: models.length
              ? "API key saved! Select a model and click Save Settings."
              : "API key saved, but no models were returned.",
            statusType: models.length ? "success" : "error",
          });
        } catch (error) {
          updateProvider(providerId, {
            loadingModels: false,
            status:
              error.response?.data?.message ||
              "API key saved, but models could not be loaded. Try Load models.",
            statusType: "error",
          });
        }

        return;
      }

      // A model is selected and saved.
      // Check that at least one provider is ready before redirecting.
      const { data } = await axios.get(`${ServerUrl}/api/ai-keys`, {
        withCredentials: true,
      });

      const providers = data.providers || {};

      const hasConfiguredProvider = Object.values(providers).some(
        (provider) =>
          provider?.configured === true && Boolean(provider?.selectedModel),
      );

      if (hasConfiguredProvider) {
        navigate("/generate");
      }
    } catch (error) {
      console.error("Save AI configuration error:", error);

      updateProvider(providerId, {
        saving: false,
        status:
          error.response?.data?.message || "Unable to save API configuration.",
        statusType: "error",
      });
    }
  };

  // Test saved API key.
  const handleTest = async (providerId) => {
    try {
      updateProvider(providerId, {
        testing: true,
        status: "",
        statusType: "",
      });

      await axios.post(
        `${ServerUrl}/api/ai-keys/${providerId}/test`,
        {},
        { withCredentials: true },
      );

      updateProvider(providerId, {
        testing: false,
        status: "Connection successful! Your API key is working.",
        statusType: "success",
      });
    } catch (error) {
      updateProvider(providerId, {
        testing: false,
        status:
          error.response?.data?.message ||
          "Connection failed. Please check your API key.",
        statusType: "error",
      });
    }
  };

  // Delete saved API key.
  const handleDelete = async (providerId) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this API key?",
    );

    if (!confirmed) return;

    try {
      updateProvider(providerId, {
        deleting: true,
        status: "",
        statusType: "",
      });

      await axios.delete(`${ServerUrl}/api/ai-keys/${providerId}`, {
        withCredentials: true,
      });

      updateProvider(providerId, {
        ...emptyProvider,
        status: "API key removed successfully.",
        statusType: "success",
      });
    } catch (error) {
      updateProvider(providerId, {
        deleting: false,
        status: error.response?.data?.message || "Unable to remove API key.",
        statusType: "error",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bp-bg)] text-[var(--bp-ink)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Back to Home */}
        <div className="mb-6 flex justify-start">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all cursor-pointer"
            style={{
              background: "rgba(242,234,217,0.04)",
              border: "1px solid var(--bp-line)",
              color: "var(--bp-ink-dim)",
            }}
          >
            <FiArrowLeft size={15} />
            Back to Home
          </button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[var(--bp-accent)] font-mono text-xs uppercase tracking-[2px] mb-3">
            <FiCpu size={15} />
            AI Configuration
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-display">
            AI Settings
          </h1>

          <p className="text-[var(--bp-ink-dim)] mt-3 text-sm sm:text-base max-w-2xl">
            Connect your own AI provider API keys and choose the models you want
            to use for component generation.
          </p>
        </div>

        {/* Security Information */}
        <div className="flex gap-3 p-4 mb-8 rounded-lg border border-[var(--bp-line)] bg-[var(--bp-panel)]">
          <FiShield
            size={20}
            className="text-[var(--bp-accent)] shrink-0 mt-0.5"
          />

          <div>
            <h3 className="font-semibold text-sm">Your API keys are private</h3>

            <p className="text-xs sm:text-sm text-[var(--bp-ink-dim)] mt-1 leading-relaxed">
              Your keys are stored encrypted on the server. They are never
              returned to the frontend or displayed after saving.
            </p>
          </div>
        </div>

        {/* Page Loading */}
        {loading && (
          <div className="flex items-center justify-center py-16 gap-3 text-[var(--bp-ink-dim)]">
            <FiLoader className="animate-spin" size={20} />
            Loading AI settings...
          </div>
        )}

        {/* Page Error */}
        {!loading && pageError && (
          <div className="flex items-start gap-3 p-4 mb-6 rounded-lg border border-red-500/30 bg-red-500/5 text-red-400">
            <FiAlertCircle size={18} className="shrink-0 mt-0.5" />

            <div className="text-sm">
              {pageError}

              <button
                onClick={fetchProviders}
                className="block mt-2 underline cursor-pointer bg-transparent border-none text-red-400"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {/* Provider Cards */}
        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {PROVIDERS.map((provider) => {
              const current = providerData[provider.id];

              return (
                <div
                  key={provider.id}
                  className="rounded-xl border border-[var(--bp-line)] bg-[var(--bp-panel)] p-5 sm:p-6"
                >
                  {/* Provider Header */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center text-lg font-bold"
                        style={{
                          backgroundColor: `${provider.color}18`,
                          color: provider.color,
                        }}
                      >
                        {provider.name === "OpenAI"
                          ? "O"
                          : provider.name === "Google Gemini"
                            ? "G"
                            : provider.name === "OpenRouter"
                              ? "R"
                              : "C"}
                      </div>

                      <div>
                        <h2 className="font-semibold text-base">
                          {provider.name}
                        </h2>

                        <p className="text-xs text-[var(--bp-ink-faint)] mt-1">
                          {provider.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 text-xs shrink-0 ${
                        current.configured
                          ? "text-emerald-400"
                          : "text-[var(--bp-ink-faint)]"
                      }`}
                    >
                      {current.configured ? (
                        <>
                          <FiCheckCircle size={14} />
                          Configured
                        </>
                      ) : (
                        <>
                          <FiXCircle size={14} />
                          Not connected
                        </>
                      )}
                    </div>
                  </div>

                  {/* API Key */}
                  <div className="mb-4">
                    <label className="block text-xs font-mono text-[var(--bp-ink-dim)] mb-2">
                      API KEY
                    </label>

                    <div className="relative">
                      <FiKey
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--bp-ink-faint)]"
                      />

                      <input
                        type={current.showKey ? "text" : "password"}
                        value={current.apiKey}
                        onChange={(e) =>
                          updateProvider(provider.id, {
                            apiKey: e.target.value,
                          })
                        }
                        placeholder={
                          current.configured
                            ? "Enter a new key to replace saved key"
                            : "Enter your API key"
                        }
                        autoComplete="new-password"
                        className="w-full h-11 pl-10 pr-11 rounded-md bg-[var(--bp-bg)] border border-[var(--bp-line)] text-sm text-[var(--bp-ink)] placeholder:text-[var(--bp-ink-faint)] outline-none focus:border-[var(--bp-accent)] transition-colors"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          updateProvider(provider.id, {
                            showKey: !current.showKey,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--bp-ink-faint)] hover:text-[var(--bp-ink)] bg-transparent border-none cursor-pointer"
                        aria-label={
                          current.showKey ? "Hide API key" : "Show API key"
                        }
                      >
                        {current.showKey ? (
                          <FiEyeOff size={17} />
                        ) : (
                          <FiEye size={17} />
                        )}
                      </button>
                    </div>

                    {current.configured && (
                      <p className="text-[11px] text-emerald-400 mt-2">
                        A key is already saved. Leave this field empty to keep
                        the existing key.
                      </p>
                    )}
                  </div>

                  {/* Model Selection */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-mono text-[var(--bp-ink-dim)]">
                        SELECT MODEL
                      </label>

                      <button
                        type="button"
                        onClick={() => loadModels(provider.id)}
                        disabled={current.loadingModels || !current.configured}
                        className="flex items-center gap-1.5 text-xs text-[var(--bp-accent)] hover:opacity-80 bg-transparent border-none cursor-pointer disabled:opacity-50"
                      >
                        <FiRefreshCw
                          size={12}
                          className={
                            current.loadingModels ? "animate-spin" : ""
                          }
                        />
                        Load models
                      </button>
                    </div>

                    <select
                      value={current.selectedModel}
                      onChange={(e) =>
                        updateProvider(provider.id, {
                          selectedModel: e.target.value,
                        })
                      }
                      className="w-full h-11 px-3 rounded-md bg-[var(--bp-bg)] border border-[var(--bp-line)] text-sm text-[var(--bp-ink)] outline-none focus:border-[var(--bp-accent)] cursor-pointer"
                    >
                      <option value="">Choose a model</option>

                      {current.models.map((model) => (
                        <option
                          key={typeof model === "string" ? model : model.id}
                          value={typeof model === "string" ? model : model.id}
                        >
                          {typeof model === "string"
                            ? model
                            : model.name || model.id}
                        </option>
                      ))}
                    </select>

                    {current.loadingModels && (
                      <p className="text-xs text-[var(--bp-ink-faint)] mt-2">
                        Loading available models...
                      </p>
                    )}
                  </div>

                  {/* Status Message */}
                  {current.status && (
                    <div
                      className={`flex items-start gap-2 text-xs p-3 rounded-md mb-4 ${
                        current.statusType === "success"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {current.statusType === "success" ? (
                        <FiCheckCircle size={15} className="shrink-0" />
                      ) : (
                        <FiAlertCircle size={15} className="shrink-0" />
                      )}

                      {current.status}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleSave(provider.id)}
                      disabled={current.saving || current.deleting}
                      className="flex-1 min-w-[110px] h-10 flex items-center justify-center gap-2 rounded-md bg-[var(--bp-accent)] text-[var(--bp-bg)] text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer border-none"
                    >
                      {current.saving ? (
                        <FiLoader className="animate-spin" size={15} />
                      ) : (
                        <FiKey size={15} />
                      )}

                      {current.saving ? "Saving..." : "Save Settings"}
                    </button>

                    {current.configured && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleTest(provider.id)}
                          disabled={current.testing || current.deleting}
                          className="h-10 px-3 flex items-center justify-center gap-2 rounded-md border border-[var(--bp-line)] text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] hover:border-[var(--bp-accent)] text-sm transition-colors disabled:opacity-50 cursor-pointer bg-transparent"
                        >
                          {current.testing ? (
                            <FiLoader className="animate-spin" size={15} />
                          ) : (
                            <FiCheckCircle size={15} />
                          )}
                          Test
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(provider.id)}
                          disabled={current.deleting || current.testing}
                          className="h-10 w-10 flex items-center justify-center rounded-md border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50 cursor-pointer bg-transparent"
                          title="Remove API key"
                        >
                          {current.deleting ? (
                            <FiLoader className="animate-spin" size={15} />
                          ) : (
                            <FiTrash2 size={15} />
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-8 text-center text-xs text-[var(--bp-ink-faint)] leading-relaxed">
          <p>You are responsible for your AI provider API usage and charges.</p>
          <p className="mt-1">
            API usage is billed directly by your selected AI provider.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AISettings;

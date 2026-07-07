import { useState, useEffect } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import { fetchContent, updateContent } from '../../utils/api';
import toast from 'react-hot-toast';
import Spinner from '../common/Spinner';

const sections = [
  { value: 'store', label: 'Store Info' },
  { value: 'hero', label: 'Hero Section' },
  { value: 'about', label: 'About Page' },
  { value: 'team', label: 'Team Members' },
  { value: 'footer', label: 'Footer' },
  { value: 'contact', label: 'Contact' },
  { value: 'trust', label: 'Trust Badges' }
];

export default function ContentManager() {
  const { t, lang } = useI18n();
  const [activeSection, setActiveSection] = useState('store');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchContent(activeSection)
      .then((res) => setEntries(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [activeSection]);

  const handleSave = async (id, field, value) => {
    setSaving(true);
    try {
      const key = activeSection === 'team' ? 'members' : entries.find(e => e._id === id)?.key;
      const payload = field === 'value'
        ? { value }
        : { value: { ...entries.find(e => e._id === id)?.value, [field]: value } };
      await updateContent(id, payload);
      setEntries((prev) => prev.map((e) => e._id === id ? { ...e, ...payload } : e));
      toast.success('Saved!');
    } catch {
      toast.error('Error saving');
    } finally {
      setSaving(false);
    }
  };

  const handleTeamSave = async (members) => {
    const entry = entries[0];
    if (!entry) return;
    setSaving(true);
    try {
      const payload = { value: { ...entry.value, [lang]: members } };
      await updateContent(entry._id, payload);
      setEntries([{ ...entry, ...payload }]);
      toast.success('Team saved!');
    } catch {
      toast.error('Error saving team');
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full px-3 py-2 border border-sand-300 rounded-lg text-sm focus:ring-2 focus:ring-terracotta-300 focus:border-terracotta-400 outline-none";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-display font-bold text-olive-800">Content Manager</h2>
        {saving && <span className="text-sm text-terracotta-500">Saving...</span>}
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {sections.map((s) => (
          <button
            key={s.value}
            onClick={() => setActiveSection(s.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === s.value ? 'bg-terracotta-500 text-white' : 'bg-sand-100 text-sand-700 hover:bg-sand-200'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        {loading ? (
          <Spinner />
        ) : entries.length === 0 ? (
          <p className="text-sand-500 text-center py-8">No content in this section</p>
        ) : activeSection === 'team' ? (
          <TeamEditor entries={entries} lang={lang} onSave={handleTeamSave} inputClass={inputClass} />
        ) : activeSection === 'trust' ? (
          <TrustEditor entries={entries} lang={lang} onSave={handleSave} inputClass={inputClass} />
        ) : (
          <div className="space-y-6">
            {entries.map((entry) => (
              <div key={entry._id}>
                <label className="block text-sm font-medium text-olive-800 mb-1 capitalize">{entry.key.replace(/-/g, ' ')}</label>
                {typeof entry.value?.[lang] === 'string' && entry.value[lang].length > 100 ? (
                  <textarea
                    defaultValue={entry.value[lang]}
                    onBlur={(e) => handleSave(entry._id, 'value', { ...entry.value, [lang]: e.target.value })}
                    className={inputClass}
                    rows={4}
                  />
                ) : typeof entry.value?.[lang] === 'string' ? (
                  <input
                    type="text"
                    defaultValue={entry.value[lang]}
                    onBlur={(e) => handleSave(entry._id, 'value', { ...entry.value, [lang]: e.target.value })}
                    className={inputClass}
                  />
                ) : (
                  <pre className="text-xs text-sand-500 bg-sand-50 p-3 rounded">{JSON.stringify(entry.value, null, 2)}</pre>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TeamEditor({ entries, lang, onSave, inputClass }) {
  const entry = entries[0];
  const val = entry?.value;
  const raw = val?.[lang] || (val?.en || val?.ar || []);
  const [members, setMembers] = useState(Array.isArray(raw) ? raw : []);

  useEffect(() => {
    const v = entry?.value;
    const arr = v?.[lang] || v?.en || v?.ar || [];
    setMembers(Array.isArray(arr) ? arr : []);
  }, [entry, lang]);

  const updateMember = (idx, field, value) => {
    setMembers((prev) => prev.map((m, i) => i === idx ? { ...m, [field]: value } : m));
  };

  const addMember = () => {
    setMembers((prev) => [...prev, { name: '', role: '', emoji: '👩🏽' }]);
  };

  const removeMember = (idx) => {
    setMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  if (!entry) return <p className="text-sand-500">No team data</p>;

  return (
    <div className="space-y-4">
      {members.map((member, idx) => (
        <div key={idx} className="flex items-center gap-3 p-3 bg-sand-50 rounded-lg">
          <input value={member.emoji} onChange={(e) => updateMember(idx, 'emoji', e.target.value)} className="w-12 text-center text-2xl input-field" />
          <input value={member.name} onChange={(e) => updateMember(idx, 'name', e.target.value)} placeholder="Name" className={inputClass} />
          <input value={member.role} onChange={(e) => updateMember(idx, 'role', e.target.value)} placeholder="Role" className={inputClass} />
          <button onClick={() => removeMember(idx)} className="text-red-400 hover:text-red-600 p-2 text-sm">Remove</button>
        </div>
      ))}
      <div className="flex gap-3">
        <button onClick={addMember} className="btn-secondary text-sm py-2">+ Add Member</button>
        <button onClick={() => onSave(members)} className="btn-primary text-sm py-2">Save Team</button>
      </div>
    </div>
  );
}

function TrustEditor({ entries, lang, onSave, inputClass }) {
  const entry = entries[0];
  const v = entry?.value;
  const raw = v?.[lang] || v?.en || v?.ar || [];
  const [badges, setBadges] = useState(Array.isArray(raw) ? raw : []);

  useEffect(() => {
    const val = entry?.value;
    const arr = val?.[lang] || val?.en || val?.ar || [];
    setBadges(Array.isArray(arr) ? arr : []);
  }, [entry, lang]);

  const updateBadge = (idx, field, value) => {
    setBadges((prev) => prev.map((b, i) => i === idx ? { ...b, [field]: value } : b));
  };

  const handleSave = () => {
    if (entry) onSave(entry._id, 'value', { ...entry.value, [lang]: badges });
  };

  if (!entry) return <p className="text-sand-500">No trust badges data</p>;

  return (
    <div className="space-y-4">
      {badges.map((badge, idx) => (
        <div key={idx} className="p-4 bg-sand-50 rounded-lg space-y-2">
          <div className="flex gap-2">
            <input value={badge.title} onChange={(e) => updateBadge(idx, 'title', e.target.value)} placeholder="Title" className={inputClass} />
            <input value={badge.icon} onChange={(e) => updateBadge(idx, 'icon', e.target.value)} placeholder="icon name" className={`${inputClass} w-24`} />
          </div>
          <input value={badge.description} onChange={(e) => updateBadge(idx, 'description', e.target.value)} placeholder="Description" className={inputClass} />
        </div>
      ))}
      <button onClick={handleSave} className="btn-primary text-sm py-2">Save Badges</button>
    </div>
  );
}

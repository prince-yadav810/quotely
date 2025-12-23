import { useState, useEffect, useRef } from 'react';
import './NotesTerms.css';

export default function NotesTerms({ notes, setNotes, terms, setTerms }) {
    const [newNote, setNewNote] = useState('');
    const [newTerm, setNewTerm] = useState('');
    const [editingNote, setEditingNote] = useState(null);
    const [editingTerm, setEditingTerm] = useState(null);

    // Menu state: { type: 'note' | 'term', index: number } | null
    const [activeMenu, setActiveMenu] = useState(null);
    const menuRef = useRef(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setActiveMenu(null);
            }
        };

        if (activeMenu) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeMenu]);

    const toggleMenu = (type, index, e) => {
        e.stopPropagation();
        if (activeMenu && activeMenu.type === type && activeMenu.index === index) {
            setActiveMenu(null);
        } else {
            setActiveMenu({ type, index });
        }
    };

    // Notes handlers
    const addNote = () => {
        if (newNote.trim()) {
            setNotes(prev => [...prev, newNote.trim()]);
            setNewNote('');
        }
    };

    const removeNote = (index) => {
        setNotes(prev => prev.filter((_, i) => i !== index));
        setActiveMenu(null);
    };

    const updateNote = (index, value) => {
        setNotes(prev => prev.map((n, i) => i === index ? value : n));
        setEditingNote(null);
    };

    // Terms handlers
    const addTerm = () => {
        if (newTerm.trim()) {
            setTerms(prev => [...prev, newTerm.trim()]);
            setNewTerm('');
        }
    };

    const removeTerm = (index) => {
        setTerms(prev => prev.filter((_, i) => i !== index));
        setActiveMenu(null);
    };

    const updateTerm = (index, value) => {
        setTerms(prev => prev.map((t, i) => i === index ? value : t));
        setEditingTerm(null);
    };

    return (
        <section className="notes-terms card no-print">
            <div className="card-header">
                <h2 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                    </svg>
                    Notes & Terms
                </h2>
            </div>
            <div className="card-body notes-terms-body">
                {/* Notes Section */}
                <div className="notes-section">
                    <h3 className="subsection-title">Notes</h3>
                    <ul className="items-list">
                        {notes.map((note, index) => (
                            <li key={index} className="list-item">
                                {editingNote === index ? (
                                    <div className="edit-row">
                                        <input
                                            type="text"
                                            value={note}
                                            onChange={(e) => {
                                                const newNotes = [...notes];
                                                newNotes[index] = e.target.value;
                                                setNotes(newNotes);
                                            }}
                                            onBlur={() => setEditingNote(null)}
                                            onKeyDown={(e) => e.key === 'Enter' && setEditingNote(null)}
                                            autoFocus
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <span className="item-text">{note}</span>
                                        <div className="item-menu-container">
                                            <button
                                                className={`btn btn-icon btn-sm menu-trigger ${activeMenu?.type === 'note' && activeMenu?.index === index ? 'active' : ''}`}
                                                onClick={(e) => toggleMenu('note', index, e)}
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="12" cy="12" r="1" />
                                                    <circle cx="12" cy="5" r="1" />
                                                    <circle cx="12" cy="19" r="1" />
                                                </svg>
                                            </button>

                                            {activeMenu?.type === 'note' && activeMenu?.index === index && (
                                                <div className="dropdown-menu" ref={menuRef}>
                                                    <button
                                                        className="dropdown-item"
                                                        onClick={() => {
                                                            setEditingNote(index);
                                                            setActiveMenu(null);
                                                        }}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                        </svg>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="dropdown-item text-danger"
                                                        onClick={() => removeNote(index)}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <path d="M18 6L6 18M6 6l12 12" />
                                                        </svg>
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                    <div className="add-item-row">
                        <input
                            type="text"
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            placeholder="Add a note..."
                            onKeyDown={(e) => e.key === 'Enter' && addNote()}
                        />
                        <button className="btn btn-primary btn-sm" onClick={addNote}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Terms Section */}
                <div className="terms-section">
                    <h3 className="subsection-title">Terms & Conditions</h3>
                    <ul className="items-list">
                        {terms.map((term, index) => (
                            <li key={index} className="list-item">
                                {editingTerm === index ? (
                                    <div className="edit-row">
                                        <input
                                            type="text"
                                            value={term}
                                            onChange={(e) => {
                                                const newTerms = [...terms];
                                                newTerms[index] = e.target.value;
                                                setTerms(newTerms);
                                            }}
                                            onBlur={() => setEditingTerm(null)}
                                            onKeyDown={(e) => e.key === 'Enter' && setEditingTerm(null)}
                                            autoFocus
                                        />
                                    </div>
                                ) : (
                                    <>
                                        <span className="item-text">{term}</span>
                                        <div className="item-menu-container">
                                            <button
                                                className={`btn btn-icon btn-sm menu-trigger ${activeMenu?.type === 'term' && activeMenu?.index === index ? 'active' : ''}`}
                                                onClick={(e) => toggleMenu('term', index, e)}
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="12" cy="12" r="1" />
                                                    <circle cx="12" cy="5" r="1" />
                                                    <circle cx="12" cy="19" r="1" />
                                                </svg>
                                            </button>

                                            {activeMenu?.type === 'term' && activeMenu?.index === index && (
                                                <div className="dropdown-menu" ref={menuRef}>
                                                    <button
                                                        className="dropdown-item"
                                                        onClick={() => {
                                                            setEditingTerm(index);
                                                            setActiveMenu(null);
                                                        }}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                        </svg>
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="dropdown-item text-danger"
                                                        onClick={() => removeTerm(index)}
                                                    >
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <path d="M18 6L6 18M6 6l12 12" />
                                                        </svg>
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                    <div className="add-item-row">
                        <input
                            type="text"
                            value={newTerm}
                            onChange={(e) => setNewTerm(e.target.value)}
                            placeholder="Add a term..."
                            onKeyDown={(e) => e.key === 'Enter' && addTerm()}
                        />
                        <button className="btn btn-primary btn-sm" onClick={addTerm}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

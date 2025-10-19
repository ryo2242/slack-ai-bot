import React, { useEffect, useState, useRef } from 'react';
import { useStore } from './store/useStore';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { SettingsModal } from './components/SettingsModal';
import { useGoogleCalendar } from './hooks/useGoogleCalendar';
import { MenuIcon, UsersIcon, SettingsIcon } from './components/Icons';

const App: React.FC = () => {
    const { initialize, isSidebarOpen, toggleSidebar, activeConversationId, getActiveConversation, getParticipantById, activeTraits, onToggleTrait, updateParticipantAvatar } = useStore();
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const calendarProps = useGoogleCalendar();

    useEffect(() => {
        initialize();
    }, [initialize]);

    const activeConversation = getActiveConversation();
    let title = 'Chat';
    let aiParticipant = null;
    let isDm = false;

    if (activeConversation) {
        if (activeConversation.type === 'dm') {
            isDm = true;
            const otherParticipantId = activeConversation.participantIds.find(id => id !== 'user');
            aiParticipant = otherParticipantId ? getParticipantById(otherParticipantId) : null;
            title = aiParticipant?.name || 'DM';
        } else {
            title = activeConversation.title || 'Group Chat';
        }
    }

    const handleAvatarClick = () => {
        if (isDm) {
          fileInputRef.current?.click();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && aiParticipant) {
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                const dataUrl = loadEvent.target?.result as string;
                if (dataUrl && dataUrl.startsWith('data:image')) {
                    updateParticipantAvatar(aiParticipant!.id, dataUrl);
                } else {
                    console.error("Invalid file format for avatar.");
                    alert("画像ファイルを選択してください。");
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col h-screen font-sans bg-slate-100 text-slate-800">
            <Sidebar 
                isOpen={isSidebarOpen} 
                onClose={toggleSidebar} 
                onOpenSettings={() => setIsSettingsOpen(true)}
            />
            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                activeTraits={activeTraits}
                onToggleTrait={onToggleTrait}
                calendarProps={calendarProps}
            />
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />

            <header className="flex items-center justify-between p-2 border-b border-slate-200 bg-white flex-shrink-0">
                <div className="flex items-center gap-2">
                    <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-slate-100">
                        <MenuIcon />
                    </button>
                    {isDm && aiParticipant ? (
                        <div className="flex items-center gap-3 cursor-pointer" onClick={handleAvatarClick}>
                            <img src={aiParticipant.avatarUrl} alt={aiParticipant.name} className="w-10 h-10 rounded-full object-cover" />
                            <span className="font-bold text-lg">{title}</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center">
                                <UsersIcon className="h-6 w-6 text-slate-500" />
                            </div>
                            <span className="font-bold text-lg">{title}</span>
                        </div>
                    )}
                </div>
                {/* Settings icon is now in the sidebar */}
            </header>

            <main className="flex-1 min-h-0">
                {activeConversationId ? (
                    <ChatView key={activeConversationId} />
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-500">
                        <p>会話を選択してください。</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useConversations, useMessages } from "@/hooks/useMessages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, MessageSquare, Loader2, Video } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

const Chat = () => {
  const { user } = useAuth();
  const { data: conversations = [], isLoading } = useConversations();
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [selectedUserName, setSelectedUserName] = useState("");
  const { messages, sendMessage } = useMessages(selectedUser);
  const [text, setText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage.mutate(text.trim());
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Derive partners from conversations
  const partners = conversations.map((conv: any) => {
    const isUserSender = conv.sender_id === user?.id;
    const partner = isUserSender ? conv.receiver : conv.sender;
    const partnerId = isUserSender ? conv.receiver_id : conv.sender_id;
    return { id: partnerId, name: partner?.full_name || "User", avatar: partner?.avatar_url };
  });

  // Deduplicate
  const uniquePartners = partners.filter(
    (p: any, i: number, arr: any[]) => arr.findIndex((x) => x.id === p.id) === i
  );

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setLocalStream(stream);
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      setShowVideo(true);
    } catch {
      // Camera not available
    }
  };

  const endVideo = () => {
    localStream?.getTracks().forEach((t) => t.stop());
    setLocalStream(null);
    setShowVideo(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="flex h-[calc(100vh-10rem)] overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        {/* Sidebar */}
        <div className="w-64 shrink-0 border-r border-border bg-muted/30 hidden sm:block">
          <div className="p-4 border-b border-border">
            <h2 className="font-display text-sm font-semibold text-card-foreground">Conversations</h2>
          </div>
          <div className="overflow-y-auto">
            {uniquePartners.length > 0 ? (
              uniquePartners.map((p: any) => (
                <button
                  key={p.id}
                  onClick={() => { setSelectedUser(p.id); setSelectedUserName(p.name); }}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent ${
                    selectedUser === p.id ? "bg-accent" : ""
                  }`}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {p.avatar ? (
                      <img src={p.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                      p.name[0]
                    )}
                  </div>
                  <span className="text-sm font-medium text-card-foreground truncate">{p.name}</span>
                </button>
              ))
            ) : (
              <p className="p-4 text-xs text-muted-foreground">No conversations yet. Accept a request to start chatting!</p>
            )}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex flex-1 flex-col">
          {selectedUser ? (
            <>
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  {/* Mobile back */}
                  <button className="sm:hidden mr-2 text-muted-foreground" onClick={() => setSelectedUser(null)}>←</button>
                  <h3 className="text-sm font-semibold text-card-foreground">{selectedUserName}</h3>
                </div>
                <Button size="sm" variant="outline" className="gap-1.5" onClick={showVideo ? endVideo : startVideo}>
                  <Video className="h-3.5 w-3.5" />
                  {showVideo ? "End Call" : "Video Call"}
                </Button>
              </div>

              {showVideo && (
                <div className="flex gap-2 bg-background p-3 border-b border-border">
                  <video ref={localVideoRef} autoPlay muted playsInline className="h-32 w-44 rounded-lg bg-muted object-cover" />
                  <video ref={remoteVideoRef} autoPlay playsInline className="h-32 w-44 rounded-lg bg-muted object-cover" />
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg: any) => {
                  const isMine = msg.sender_id === user?.id;
                  return (
                    <div key={msg.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${
                          isMine
                            ? "bg-primary text-primary-foreground rounded-br-md"
                            : "bg-muted text-foreground rounded-bl-md"
                        }`}
                      >
                        <p>{msg.content}</p>
                        <p className={`mt-1 text-[10px] ${isMine ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                          {format(new Date(msg.created_at), "HH:mm")}
                          {isMine && msg.seen && " · Seen"}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-border p-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1"
                    maxLength={2000}
                  />
                  <Button size="icon" onClick={handleSend} disabled={!text.trim() || sendMessage.isPending}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-center">
              <div>
                <MessageSquare className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">
                  {uniquePartners.length > 0
                    ? "Select a conversation to start chatting"
                    : "No conversations yet. Accept a request first!"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;

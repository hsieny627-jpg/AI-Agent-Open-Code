#!/usr/bin/env python3
"""tools/xmas_music.py — 🎄 聖誕卡（xmas/）的 14 首配樂
旋律 ＝ 公版傳統曲（作者都過世超過 70 年或民謠），編曲 ＝ 這支程式自己寫的；音源 ＝ FluidR3 GM（MIT 授權）。
要先：apt-get install fluidsynth fluid-soundfont-gm；pip install mido
用法：python3 tools/xmas_music.py [代號 ...]  ➜ xmas/mu/<代號>.mp3（約 40～60 秒，結尾淡出，可以重複播）
旋律寫法：'G4:1.5' ＝ 音高:幾拍，'r:1' ＝ 休息；和弦 'C:3' ＝ 和弦:幾拍。旋律總拍數和和弦總拍數不一樣 ＝ 停下來報錯。"""
import sys, os, re, subprocess, tempfile, random
import mido
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','xmas','mu'); SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pit(s):
    m=re.fullmatch(r'([A-G])([#b]?)(-?\d)',s); return 12*(int(m[3])+1)+N[m[1]]+{'#':1,'b':-1,'':0}[m[2]]
def seq(s):
    out=[]; t=0
    for x in s.replace('|',' ').split():
        a,d=x.split(':'); d=float(d); out.append((t,None if a=='r' else a,d)); t+=d
    return out,t
CH={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'m7':[0,3,7,10],'M7':[0,4,7,11],'sus':[0,5,7],'9':[0,4,7,14]}
def chord(s):
    m=re.fullmatch(r'([A-G][#b]?)(m7|M7|m|7|sus|9)?',s); r=N[m[1][0]]+({'#':1,'b':-1}.get(m[1][1:],0)); return r,CH[m[2] or '']
S={}
def song(k,name,by,beats,bpm,mel,ch,style,rep=1,up=0,pick=0): S[k]=dict(name=name,by=by,beats=beats,bpm=bpm,mel=mel,ch=ch,style=style,rep=rep,up=up,pick=pick)
song('silent','Silent Night','Franz Xaver Gruber, 1818',3,84,
 'G4:1.5 A4:.5 G4:1|E4:3|G4:1.5 A4:.5 G4:1|E4:3|D5:2 D5:1|B4:3|C5:2 C5:1|G4:3|A4:2 A4:1|C5:1.5 B4:.5 A4:1|G4:1.5 A4:.5 G4:1|E4:3|A4:2 A4:1|C5:1.5 B4:.5 A4:1|G4:1.5 A4:.5 G4:1|E4:3|D5:2 D5:1|F5:1.5 D5:.5 B4:1|C5:3|E5:3|C5:1 G4:1 E4:1|G4:1.5 F4:.5 D4:1|C4:3|r:3',
 'C:3 C:3 C:3 C:3 G:3 G7:3 C:3 C:3 F:3 F:3 C:3 C:3 F:3 F:3 C:3 C:3 G:3 G7:3 C:3 C:3 C:3 G7:3 C:3 C:3','musicbox',up=5)
song('jingle','Jingle Bells','James Lord Pierpont, 1857',4,184,
 'G4:1 E5:1 D5:1 C5:1|G4:4|G4:1 E5:1 D5:1 C5:1|A4:4|A4:1 F5:1 E5:1 D5:1|B4:4|G5:1 G5:1 F5:1 D5:1|E5:4|G4:1 E5:1 D5:1 C5:1|G4:4|G4:1 E5:1 D5:1 C5:1|A4:3 A4:1|A4:1 F5:1 E5:1 D5:1|G5:1 G5:1 G5:1 G5:1|A5:1 G5:1 F5:1 D5:1|C5:2 G5:2|'
 'E5:1 E5:1 E5:2|E5:1 E5:1 E5:2|E5:1 G5:1 C5:1.5 D5:.5|E5:4|F5:1 F5:1 F5:1.5 F5:.5|F5:1 E5:1 E5:1 E5:.5 E5:.5|E5:1 D5:1 D5:1 E5:1|D5:2 G5:2|E5:1 E5:1 E5:2|E5:1 E5:1 E5:2|E5:1 G5:1 C5:1.5 D5:.5|E5:4|F5:1 F5:1 F5:1.5 F5:.5|F5:1 E5:1 E5:1 E5:.5 E5:.5|G5:1 G5:1 F5:1 D5:1|C5:4',
 'C:4 C:4 C:4 F:4 F:4 G:4 G7:4 C:4 C:4 C:4 C:4 F:4 F:4 G:4 G7:4 C:2 G7:2 C:4 C:4 C:4 C:4 F:4 C:4 D7:4 G:4 C:4 C:4 C:4 C:4 F:4 C:4 G7:4 C:4','sleigh')
song('wewish','We Wish You a Merry Christmas','English traditional carol',3,168,
 'G4:1|C5:1 C5:.5 D5:.5 C5:.5 B4:.5|A4:1 A4:1 A4:1|D5:1 D5:.5 E5:.5 D5:.5 C5:.5|B4:1 G4:1 G4:1|E5:1 E5:.5 F5:.5 E5:.5 D5:.5|C5:1 A4:1 G4:.5 G4:.5|A4:1 D5:1 B4:1|C5:2 G4:1|C5:1 C5:1 C5:1|B4:2 B4:1|C5:1 B4:1 A4:1|G4:2 D5:1|E5:1 D5:1 C5:1|G5:1 G4:1 G4:.5 G4:.5|A4:1 D5:1 B4:1|C5:2 G4:1|'
 'C5:1 C5:.5 D5:.5 C5:.5 B4:.5|A4:1 A4:1 A4:1|D5:1 D5:.5 E5:.5 D5:.5 C5:.5|B4:1 G4:1 G4:1|E5:1 E5:.5 F5:.5 E5:.5 D5:.5|C5:1 A4:1 G4:.5 G4:.5|A4:1 D5:1 B4:1|C5:3',
 'C:1 C:3 F:3 D7:3 G:3 E7:3 Am:3 F:1 G7:2 C:3 C:3 G:3 D7:3 G:3 C:3 C:3 F:1 G7:2 C:3 C:3 F:3 D7:3 G:3 E7:3 Am:3 F:1 G7:2 C:3','orch',pick=1)
song('deck','Deck the Halls','Welsh traditional melody, 16th c.',4,176,
 'G5:1.5 F5:.5 E5:1 D5:1|C5:1 D5:1 E5:1 C5:1|D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5|C5:1 B4:1 C5:2|G5:1.5 F5:.5 E5:1 D5:1|C5:1 D5:1 E5:1 C5:1|D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5|C5:1 B4:1 C5:2|D5:1.5 E5:.5 F5:1 D5:1|E5:1.5 F5:.5 G5:1 D5:1|E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1|B5:1 A5:1 G5:2|G5:1.5 F5:.5 E5:1 D5:1|C5:1 D5:1 E5:1 C5:1|A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5|E5:1 D5:1 C5:2',
 'C:4 C:4 G:2 C:2 G7:2 C:2 C:4 C:4 G:2 C:2 G7:2 C:2 G7:4 C:4 C:2 F:2 G:1 D7:1 G:2 C:4 C:4 F:2 C:2 G7:2 C:2','edm',rep=2)
song('tree','O Christmas Tree','German traditional, 16th c. / 1824',3,104,
 'G4:1|C5:.75 C5:.25 C5:1 D5:1|E5:.75 E5:.25 E5:1.5 E5:.5|D5:.5 E5:.5 F5:1 B4:1|D5:1 C5:1 G4:1|C5:.75 C5:.25 C5:1 D5:1|E5:.75 E5:.25 E5:1.5 E5:.5|D5:.5 E5:.5 F5:1 B4:1|D5:1 C5:1 r:.5 G5:.5|G5:.5 E5:.5 A5:1.5 G5:.5|G5:.5 F5:.5 F5:1.5 F5:.5|F5:.5 D5:.5 G5:1.5 F5:.5|F5:.5 E5:.5 E5:1 G4:1|C5:.75 C5:.25 C5:1 D5:1|E5:.75 E5:.25 E5:1.5 E5:.5|D5:.5 E5:.5 F5:1 B4:1|D5:1 C5:1 r:1',
 'C:1 C:2 G7:1 C:3 Dm:1 G7:2 C:3 C:2 G7:1 C:3 Dm:1 G7:2 C:3 C:3 G7:3 G7:3 C:3 C:2 G7:1 C:3 Dm:1 G7:2 C:3','lofi',pick=1)
song('joy','Joy to the World','Lowell Mason, 1839',2,92,
 'C6:1 B5:.75 A5:.25|G5:1.5 F5:.5|E5:1 D5:1|C5:1.5 G5:.5|A5:1.5 A5:.5|B5:1.5 B5:.5|C6:1.5 C6:.5|C6:.5 B5:.5 A5:.5 G5:.5|G5:.75 F5:.25 E5:.5 C6:.5|C6:.5 B5:.5 A5:.5 G5:.5|G5:.75 F5:.25 E5:.5 E5:.5|E5:.5 E5:.5 E5:.5 E5:.25 F5:.25|G5:1.5 F5:.25 E5:.25|D5:.5 D5:.5 D5:.5 D5:.25 E5:.25|F5:1.5 E5:.25 D5:.25|C5:.5 C6:1 A5:.5|G5:.75 F5:.25 E5:.5 F5:.5|E5:1 D5:1|C5:2|r:2',
 'C:2 C:2 G7:2 C:2 F:2 G:2 C:2 C:2 C:2 C:2 C:2 C:2 C:2 G7:2 G7:2 C:1 F:1 C:1.5 F:.5 C:1 G7:1 C:2 C:2','brass')
song('noel','The First Noel','English traditional, 1833',3,100,
 'E4:.5 D4:.5|C4:1.5 D4:.5 E4:.5 F4:.5|G4:2 A4:.5 B4:.5|C5:1 B4:1 A4:1|G4:2 A4:.5 B4:.5|C5:1 B4:1 A4:1|G4:1 A4:1 B4:1|C5:1 G4:1 F4:1|E4:2 E4:.5 D4:.5|C4:1.5 D4:.5 E4:.5 F4:.5|G4:2 C5:.5 B4:.5|A4:2 A4:1|G4:3|C5:1 B4:1 A4:1|G4:1 A4:1 B4:1|C5:1 G4:1 F4:1|E4:2 r:1',
 'C:1 C:3 G:3 F:3 C:3 F:3 G:3 C:2 G7:1 C:3 C:3 C:3 F:3 C:3 F:3 G:3 C:2 G7:1 C:3','harp',up=7,pick=1)
song('faith','O Come, All Ye Faithful','John Francis Wade, 1751',4,108,
 'C5:1|C5:2 G4:1 C5:1|D5:2 G4:2|E5:1 D5:1 E5:1 F5:1|E5:2 D5:1 C5:1|C5:2 B4:1 A4:1|B4:1 C5:1 D5:1 E5:1|B4:2 A4:1.5 G4:.5|G4:4|G5:2 F5:1 E5:1|F5:2 E5:2|D5:1 E5:1 C5:1 D5:1|B4:1.5 A4:.5 G4:1 C5:1|C5:1 B4:1 C5:1 D5:1|C5:2 G4:1 E5:1|E5:1 D5:1 E5:1 F5:1|E5:2 D5:1 E5:1|F5:1 E5:1 D5:1 C5:1|B4:2 C5:1 F5:1|E5:2 D5:1.5 C5:.5|C5:3',
 'C:1 C:4 G:4 C:2 C:1 F:1 C:2 G:1 C:1 Am:2 D7:2 G:2 G:2 G:2 D7:2 G:4 C:4 F:2 C:2 G:1 C:1 Am:1 G:1 G:3 C:1 C:1 G:1 C:1 G:1 C:4 C:3 F:1 C:2 G:2 Dm:2 Am:2 G:2 C:1 F:1 C:2 G7:2 C:3','choir',pick=1)
song('hark','Hark! The Herald Angels Sing','Felix Mendelssohn, 1840',4,116,
 'G4:1 C5:1 C5:1.5 B4:.5|C5:1 E5:1 E5:1 D5:1|G5:1 G5:1 G5:1.5 F5:.5|E5:1 D5:1 E5:2|G4:1 C5:1 C5:1.5 B4:.5|C5:1 E5:1 E5:1 D5:1|G5:1 D5:1 D5:1.5 B4:.5|B4:1 A4:1 G4:2|G5:1 G5:1 G5:1 C5:1|F5:1 E5:1 E5:1 D5:1|G5:1 G5:1 G5:1 C5:1|F5:1 E5:1 E5:1 D5:1|A5:1 A5:1 A5:1 G5:1|F5:1 E5:1 F5:2|D5:1 E5:.5 F5:.5 G5:1.5 C5:.5|C5:1 D5:1 E5:2|A5:1.5 A5:.5 A5:1 G5:1|F5:1 E5:1 F5:2|D5:1 E5:.5 F5:.5 G5:1.5 C5:.5|C5:1 D5:1 C5:2',
 'C:4 C:3 G:1 C:4 C:1 G:1 C:2 C:4 C:3 G:1 G:4 D7:2 G:2 C:4 G:1 C:2 G:1 C:4 G:1 C:2 G:1 F:4 Dm:1 A7:1 Dm:2 G7:2 C:2 G7:2 C:2 F:4 Dm:1 A7:1 Dm:2 G7:2 C:2 G7:2 C:2','orch')
song('angels','Angels We Have Heard on High','French traditional carol',4,132,
 'E5:1 E5:1 E5:1 G5:1|G5:1.5 F5:.5 E5:2|E5:1 D5:1 E5:1 G5:1|E5:1.5 D5:.5 C5:2|E5:1 E5:1 E5:1 G5:1|G5:1.5 F5:.5 E5:2|E5:1 D5:1 E5:1 G5:1|E5:1.5 D5:.5 C5:2|G5:2 A5:.5 G5:.5 F5:.5 E5:.5|F5:2 G5:.5 F5:.5 E5:.5 D5:.5|E5:2 F5:.5 E5:.5 D5:.5 C5:.5|D5:1.5 G4:.5 G4:2|C5:1 D5:1 E5:1 F5:1|E5:2 D5:2|G5:2 A5:.5 G5:.5 F5:.5 E5:.5|F5:2 G5:.5 F5:.5 E5:.5 D5:.5|E5:2 F5:.5 E5:.5 D5:.5 C5:.5|D5:1.5 G4:.5 G4:2|C5:1 D5:1 E5:1 F5:1|E5:2 D5:2|C5:4',
 'C:4 G7:2 C:2 C:2 C:2 G7:2 C:2 C:4 G7:2 C:2 C:2 C:2 G7:2 C:2 C:2 A7:2 Dm:2 G7:2 C:2 F:2 G:4 C:1 G:1 C:1 F:1 C:2 G7:2 C:2 A7:2 Dm:2 G7:2 C:2 F:2 G:4 C:1 G:1 C:1 F:1 C:2 G7:2 C:4','synth')
song('nick','Jolly Old Saint Nicholas','Traditional, 19th c.',4,152,
 'E5:1 E5:1 E5:1 E5:1|D5:1 D5:1 D5:2|C5:1 C5:1 C5:1 C5:1|E5:4|A4:1 A4:1 A4:1 A4:1|G4:1 G4:1 C5:2|D5:1 C5:1 D5:1 E5:1|D5:4|E5:1 E5:1 E5:1 E5:1|D5:1 D5:1 D5:2|C5:1 C5:1 C5:1 C5:1|E5:4|A4:1 A4:1 A4:1 A4:1|G4:1 G4:1 C5:2|D5:1 C5:1 D5:1 E5:1|C5:4',
 'C:4 G:4 Am:4 Em:4 F:4 C:4 D7:4 G7:4 C:4 G:4 Am:4 Em:4 F:4 C:4 G7:4 C:4','jazz',rep=2)
_b='Bb5:1 A5:.5 Bb5:.5 G5:1|'; _h='D6:1 C6:.5 D6:.5 Bb5:1|'
song('carol','Carol of the Bells','Mykola Leontovych, 1916',3,176,
 _b*12+_h*8+_b*4+_h*4+_b*8,
 'Gm:3 '*4+'Gm:3 F:3 Eb:3 D7:3 '*2+'Bb:3 F:3 Gm:3 D:3 Bb:3 F:3 Eb:3 D7:3 '+'Gm:3 F:3 Eb:3 D7:3 '+'Bb:3 F:3 Eb:3 D7:3 '+'Gm:3 F:3 Eb:3 D7:3 Gm:3 Gm:3 Gm:3 Gm:3','epic')
song('canon','Canon in D (Christmas bells)','Johann Pachelbel, c. 1680',4,112,
 'F#5:2 E5:2|D5:2 C#5:2|B4:2 A4:2|B4:2 C#5:2|D5:1 F#5:1 A5:1 G5:1|F#5:1 D5:1 F#5:1 E5:1|D5:1 B4:1 D5:1 A5:1|G5:1 B5:1 A5:1 G5:1|F#5:1 D5:1 E5:1 C#5:1|D5:1 F#5:1 A5:1 A4:1|B4:1 G4:1 A4:1 F#4:1|G4:1 D5:1 D5:1.5 C#5:.5|A5:1 F#5:.5 G5:.5 A5:1 F#5:.5 G5:.5|A5:.5 A4:.5 B4:.5 C#5:.5 D5:.5 E5:.5 F#5:.5 G5:.5|F#5:1 D5:.5 E5:.5 F#5:1 F#4:.5 G4:.5|A4:.5 B4:.5 A4:.5 G4:.5 A4:.5 F#4:.5 G4:.5 A4:.5|D5:4',
 'D:2 A:2 Bm:2 F#m:2 G:2 D:2 G:2 A:2 '*4+'D:4','harp')
song('auld','Auld Lang Syne','Scottish traditional, 18th c.',4,104,
 'G4:1|C5:1.5 C5:.5 C5:1 E5:1|D5:1.5 C5:.5 D5:1 E5:1|C5:1.5 C5:.5 E5:1 G5:1|A5:3 A5:1|G5:1.5 E5:.5 E5:1 C5:1|D5:1.5 C5:.5 D5:1 E5:1|C5:1.5 A4:.5 A4:1 G4:1|C5:3 A5:1|G5:1.5 E5:.5 E5:1 C5:1|D5:1.5 C5:.5 D5:1 A5:1|G5:1.5 E5:.5 E5:1 G5:1|A5:3 A5:1|G5:1.5 E5:.5 E5:1 C5:1|D5:1.5 C5:.5 D5:1 E5:1|C5:1.5 A4:.5 A4:1 G4:1|C5:3',
 'C:1 C:4 G:4 C:4 F:4 C:4 G:4 F:2 G:2 C:4 C:4 G:4 C:4 F:4 C:4 G:4 F:2 G:2 C:3','piano',pick=1)
# 樂器（GM 0 起算）：0 鋼琴 4 電鋼琴 8 鐘琴 celesta 9 glockenspiel 10 音樂盒 11 vibraphone 14 管鐘 32 低音貝斯 38 合成貝斯 46 豎琴 48 弦樂 49 慢弦樂 52 合唱 53 哼唱 60 法國號 61 銅管 73 長笛 81 鋸齒主音 88 新世紀 89 溫暖和音 90 複合 95 掃弦
# 每一種編曲：lead [(樂器, 八度, 音量)]、pad、arp(樂器, 型態)、bass、drum、rev
ST={
 'musicbox':dict(lead=[(10,1,96),(8,1,50)],pad=(49,44),arp=(46,'8',46),bass=None,drum=None,rev=1.0),
 'sleigh':dict(lead=[(9,1,84),(73,0,74),(8,0,64)],pad=(48,46),arp=(45,'off',52),bass=(32,74),drum='sleigh',rev=.6),
 'orch':dict(lead=[(48,0,92),(73,1,64),(9,1,50)],pad=(60,52),arp=(46,'8',46),bass=(43,76),drum='orch',rev=.9),
 'edm':dict(lead=[(81,0,72),(9,1,62)],pad=(89,52),arp=(81,'16',36),bass=(38,88),drum='edm',rev=.45),
 'lofi':dict(lead=[(4,0,92),(11,0,42)],pad=(89,42),arp=(4,'8',34),bass=(33,80),drum='lofi',rev=.5),
 'brass':dict(lead=[(56,0,84),(61,0,58),(14,0,56)],pad=(48,62),arp=(46,'8',44),bass=(58,70),drum='orch',rev=.9),
 'harp':dict(lead=[(73,0,82),(8,1,56)],pad=(49,48),arp=(46,'8',62),bass=(43,54),drum='chime',rev=1.0),
 'choir':dict(lead=[(52,0,96),(48,0,62)],pad=(53,58),arp=(46,'8',40),bass=(43,72),drum='chime',rev=1.0),
 'synth':dict(lead=[(80,0,54),(11,1,66)],pad=(90,54),arp=(88,'16',50),bass=(38,84),drum='wave',rev=.8),
 'jazz':dict(lead=[(11,0,92)],pad=(0,40),arp=(0,'off',56),bass=(32,92),drum='swing',rev=.45),
 'epic':dict(lead=[(48,0,86),(9,0,80),(14,-1,56)],pad=(52,66),arp=(48,'8',50),bass=(43,96),drum='epic',rev=.9),
 'piano':dict(lead=[(0,0,88),(48,0,40)],pad=(49,46),arp=(0,'8',46),bass=(43,54),drum='chime',rev=.8),
}
TPB=480
def build(k):
    s=S[k]; st=ST[s['style']]; bpm=s['bpm']; mel,mt=seq(s['mel']); cs,ct=seq(s['ch'])
    if abs(mt-ct)>1e-6: raise SystemExit('%s 旋律 %s 拍、和弦 %s 拍 不一樣'%(k,mt,ct))
    bar=s['beats']; pk=s['pick']; rep=s['rep']; rnd=random.Random(7); up=s['up']
    intro=bar*2 if bar>2 else bar*4; ev=[]   # (拍, 種類, 頻道, 音, 力度)
    def note(ch,t,p,d,v):
        t+=rnd.uniform(-.008,.008) if t>0.02 else 0; ev.append((t,1,ch,p,max(1,min(127,int(v+rnd.uniform(-5,5)))))); ev.append((t+max(.08,d),0,ch,p,0))
    L=st['lead']; total=intro+(mt-pk if rep==1 else 0)
    body=mt; end=0
    c0=[c for c in cs]
    def bed(t0,seqc,soft=1.0,full=True):
        for (t,c,d) in seqc:
            r,iv=chord(c); r=(r+up)%12; T=t0+t
            base=48+r if r<8 else 36+r
            tones=[base+i for i in iv]
            for p in tones: note(4,T,p+12 if p<52 else p,d*.98,st['pad'][1]*soft)
            if st['bass'] and full:
                b=36+r if r<9 else 24+r
                if s['style'] in('sleigh','jazz','lofi','edm','synth'):
                    q=0
                    while q<d-1e-6:
                        note(6,T+q,b if int(round(q))%2==0 else b+7,min(.9,d-q),st['bass'][1]*soft); q+=1
                else: note(6,T,b,d*.95,st['bass'][1]*soft)
            a,ty,v=st['arp']; step={'8':.5,'16':.25,'off':1}[ty]; seqn=[tones[0],tones[1],tones[2],tones[1]+12,tones[0]+12,tones[2],tones[1],tones[2]]
            q=0;i=0
            while q<d-1e-6:
                if ty=='off':
                    for p in tones[1:]: note(5,T+q+.5,p+12,.3,v*soft)
                else: note(5,T+q,seqn[i%len(seqn)]+12,step*(2.4 if a in(46,0,4) else .9),v*soft*(1.0 if i%4==0 else .86))
                q+=step;i+=1
    # 前奏：第一個和弦鋪底
    first=[x for x in cs if x[0]>=pk][0][1]
    bed(0,[(i*bar,first,bar) for i in range(int(intro/bar))],.8,False)
    if pk: c1=[(t,c,d) for t,c,d in cs if t>=pk-1e-6]; m1=mel
    else: c1=cs; m1=mel
    t=intro-pk
    for rr in range(rep):
        if rr: t+=mt
        bed(t,[(a,c,d) for a,c,d in (cs if rr or not pk else c1)],1.0+.06*rr)
        for (a,n,d) in m1:
            if n is None: continue
            for j,(ins,octv,v) in enumerate(L):
                p=pit(n)+up+12*octv
                note(j,t+a,p,d*.96,v+ (6 if (a-pk)%bar<1e-6 else 0))
            if s['style'] in('orch','brass','choir') and d>=1: note(1,t+a,pit(n)+up-12,d*.95,46)
    end=t+mt
    r,iv=chord(cs[-1][1]); r=(r+up)%12
    for i,p in enumerate([48+r+x for x in iv]+[60+r]): note(5,end+i*.18,p+12,4,58)
    note(4,end,48+r,4,46)
    # 打擊
    D=st['drum']; q=intro if D in('edm','lofi','jazz','swing','wave','epic') else 0; dt=[]
    def dr(t,p,v): dt.append((t,p,v))
    b=0; tt=q
    while tt<end-1e-6:
        x=round(tt-intro,3); inb=x%bar
        if D=='sleigh': dr(tt,83,70); dr(tt+.5,83,46); (inb==0) and dr(tt,36,44)
        elif D=='orch':
            if inb==0: dr(tt,81,34); dr(tt,83,36)
        elif D=='chime':
            if inb==0 and int(x/bar)%4==0: dr(tt,84,50)
            if inb==0: dr(tt,83,22)
        elif D=='edm':
            dr(tt,36,104); dr(tt+.5,42,58); dr(tt+.5,83,40)
            if inb%2==1: dr(tt,39,72)
        elif D=='lofi':
            if inb==0: dr(tt,36,78)
            if inb==1: dr(tt,37,56)
            dr(tt,42,34); dr(tt+.5,42,24)
        elif D=='swing':
            dr(tt,51,52); (int(x)%2==1) and (dr(tt+.66,51,38),dr(tt,44,44)); (inb==0) and dr(tt,36,40); dr(tt,83,26)
        elif D=='wave':
            if inb in(0,2): dr(tt,36,96)
            if inb in(1,3): dr(tt,40,82)
            dr(tt,42,46); dr(tt+.5,42,40)
        elif D=='epic':
            n=int(x/bar)
            if inb==0: dr(tt,41,96 if n>=12 else 62); dr(tt,83,56)
            if n>=12: dr(tt+.5,45,58); (inb==0) and dr(tt,49 if n%8==4 else 36,74)
        tt+=1
    for a,p,v in dt: ev.append((max(0,a),1,9,p,min(127,int(v+rnd.uniform(-4,4))))); ev.append((a+.2,0,9,p,0))
    mid=mido.MidiFile(ticks_per_beat=TPB); tr=mido.MidiTrack(); mid.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm)))
    prog={j:x[0] for j,x in enumerate(L)}; prog.update({4:st['pad'][0],5:st['arp'][0],6:(st['bass'] or (43,0))[0]})
    if len(L)<2: prog[1]=48
    pan={0:64,1:50,2:80,4:64,5:88,6:60,9:64}
    for c,p in prog.items():
        tr.append(mido.Message('program_change',channel=c,program=p)); tr.append(mido.Message('control_change',channel=c,control=10,value=pan.get(c,64)))
        tr.append(mido.Message('control_change',channel=c,control=91,value=int(90*st['rev']))); tr.append(mido.Message('control_change',channel=c,control=93,value=20 if c in(4,5) else 0))
    tr.append(mido.Message('control_change',channel=9,control=91,value=int(60*st['rev'])))
    now=0
    for (t,on,c,p,v) in sorted(ev,key=lambda e:(e[0],e[1])):
        tk=int(round(t*TPB)); tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=max(0,min(127,p)),velocity=v,time=max(0,tk-now))); now=max(now,tk)
    f=tempfile.mkdtemp(); mid.save(f+'/a.mid'); sec=(end+5)*60/bpm
    subprocess.run(['fluidsynth','-ni','-q','-g','0.7','-r','44100','-o','synth.reverb.room-size=0.75','-o','synth.reverb.level=0.75','-o','synth.reverb.width=60','-F',f+'/a.wav',SF,f+'/a.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    mx=min(sec,66); os.makedirs(OUT,exist_ok=True)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f+'/a.wav','-t',str(mx),'-af','highpass=f=35,loudnorm=I=-18:TP=-2:LRA=9,afade=t=out:st=%.2f:d=3'%(mx-3.2),'-ar','44100','-ac','2','-b:a','80k',OUT+'/'+k+'.mp3'],check=True)
    return k,round(mx,1),os.path.getsize(OUT+'/'+k+'.mp3')//1024
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    ks=sys.argv[1:] or list(S)
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(build,ks): print(*r)

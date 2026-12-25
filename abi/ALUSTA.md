# Temporary helper branch: instructions for cloud sessions that build landmarks of level 4. Never merge this into l4.
Set up once, so that every path in the briefs works unchanged:

    L=/tmp/claude-0/s/443924955156/scratchpad/l4; mkdir -p $L/wt $L/pildid $L/lukk $L/qa
    git -C /home/user/shitbox fetch -q origin; git -C /home/user/shitbox archive origin/l4-abi abi | tar x -C $L && cp -r $L/abi/. $L/

Your repo is at another path? Use that path wherever the briefs say /home/user/shitbox.


import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://tmerpkvegtbpdbeqzwvh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_LhypLYRDTJKcgiGNA7rkWw_V5NnA28T';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const loginBox = document.getElementById('login');
const dashboard = document.getElementById('dashboard');
const message = document.getElementById('message');

async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        loginBox.style.display = 'block';
        dashboard.style.display = 'none';
        return;
    }

    const { data, error } = await supabase
        .from('admins')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle();

    if (error || !data) {
        await supabase.auth.signOut();
        message.textContent = 'You do not have admin permissions.';
        loginBox.style.display = 'block';
        dashboard.style.display = 'none';
        return;
    }

    loginBox.style.display = 'none';
    dashboard.style.display = 'block';

    loadEntries();
    loadChampions();
}

document.getElementById('loginBtn').addEventListener('click', async () => {
    message.textContent = 'Logging in...';

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        message.textContent = error.message;
        return;
    }

    await checkAdmin();
});

document.getElementById('logoutBtn').addEventListener('click', async () => {
    await supabase.auth.signOut();
    location.reload();
});

async function loadEntries() {
    const list = document.getElementById('entriesList');
    list.textContent = 'Loading...';

    const { data, error } = await supabase
        .from('entries')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        list.textContent = error.message;
        return;
    }

    list.replaceChildren();

    if (!data.length) {
        list.textContent = 'No entries yet.';
        return;
    }

    data.forEach(entry => {
        const record = document.createElement('div');
        record.className = 'record';

        const username = document.createElement('strong');
        username.textContent = entry.chess_username;

        const remove = document.createElement('button');
        remove.className = 'delete-button';
        remove.textContent = 'DELETE';
        remove.addEventListener('click', () => deleteEntry(entry.id));

        record.append(username, remove);
        list.appendChild(record);
    });
}

async function deleteEntry(id) {
    if (!confirm('Delete this entry?')) return;

    const { error } = await supabase
        .from('entries')
        .delete()
        .eq('id', id);

    if (error) alert(error.message);
    else loadEntries();
}

document.getElementById('addChampionBtn').addEventListener('click', async () => {
    const username = document.getElementById('championUsername').value.trim();
    const achievement = document.getElementById('achievement').value.trim()
        || 'First Honoured Cup';

    const result = document.getElementById('championMessage');

    if (!username) {
        result.textContent = 'Enter a Chess.com username.';
        return;
    }

    const { error } = await supabase
        .from('champions')
        .insert({
            chess_username: username,
            achievement: achievement
        });

    if (error) {
        result.textContent = error.message;
        return;
    }

    result.textContent = 'Champion added!';
    document.getElementById('championUsername').value = '';
    document.getElementById('achievement').value = '';

    loadChampions();
});

async function loadChampions() {
    const list = document.getElementById('championsList');
    list.textContent = 'Loading...';

    const { data, error } = await supabase
        .from('champions')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        list.textContent = error.message;
        return;
    }

    list.replaceChildren();

    if (!data.length) {
        list.textContent = 'No champions yet.';
        return;
    }

    data.forEach(champion => {
        const record = document.createElement('div');
        record.className = 'record';

        const name = document.createElement('strong');
        name.textContent = '🏆 ' + champion.chess_username;

        const achievement = document.createElement('p');
        achievement.textContent = champion.achievement;

        const remove = document.createElement('button');
        remove.className = 'delete-button';
        remove.textContent = 'DELETE';
        remove.addEventListener('click', () => deleteChampion(champion.id));

        record.append(name, achievement, remove);
        list.appendChild(record);
    });
}

async function deleteChampion(id) {
    if (!confirm('Remove this champion?')) return;

    const { error } = await supabase
        .from('champions')
        .delete()
        .eq('id', id);

    if (error) alert(error.message);
    else loadChampions();
}

checkAdmin();

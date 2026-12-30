"""يقرأ عدد الزيارات من Cloudflare Web Analytics ويكتب stats.json. المفتاح (قراءة الإحصاءات فقط) في أسرار GitHub باسم CF_TOKEN ولا يُطبع أبداً. يعمل كل ساعة مع الأخبار."""
import datetime, json, os, sys, time, urllib.error, urllib.request

API, HOST = "https://api.cloudflare.com/client/v4", "crypto.kiffaa.com"


def call(path, token, body=None):
    r = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(r, timeout=30) as x:
            return json.load(x)
    except urllib.error.HTTPError as e:
        try:
            return json.load(e)
        except Exception:
            return {"errors": [{"message": f"HTTP {e.code}"}]}


def why(j):
    return "; ".join(str(e.get("message", e)) for e in j.get("errors") or [])[:300]


def account(token):
    """معرّف الحساب: من السر CF_ACCOUNT إن وُجد، وإلا يُسأل عنه Cloudflare"""
    a = os.environ.get("CF_ACCOUNT", "").strip()
    if a:
        return a
    j = call("/accounts", token)
    if j.get("result"):
        return j["result"][0]["id"]
    g = call("/graphql", token, {"query": "{viewer{accounts(limit:1){accountTag}}}"})
    try:
        return g["data"]["viewer"]["accounts"][0]["accountTag"]
    except Exception:
        raise RuntimeError("account: " + (why(j) or why(g) or "not found"))


def groups(token, acc, dim, since, order, limit=40):
    q = """query($a:String!,$f:AccountRumPageloadEventsAdaptiveGroupsFilter_InputObject!){viewer{accounts(filter:{accountTag:$a}){g:rumPageloadEventsAdaptiveGroups(limit:%d,filter:$f,orderBy:[%s]){count sum{visits} dimensions{k:%s}}}}}""" % (limit, order, dim)
    j = {}
    for extra in ([{"bot": 0}], []):
        j = call("/graphql", token, {"query": q, "variables": {"a": acc, "f": {"AND": [{"date_geq": since}, {"requestHost": HOST}] + extra}}})
        if not j.get("errors"):
            break
    if j.get("errors") or not (j.get("data") or {}).get("viewer", {}).get("accounts"):
        raise RuntimeError(dim + ": " + (why(j) or "no data"))
    return [[x["dimensions"]["k"] or "", x["sum"]["visits"], x["count"]] for x in j["data"]["viewer"]["accounts"][0]["g"]]


def main(out):
    token = os.environ.get("CF_TOKEN", "").strip()
    if not token:
        print("no CF_TOKEN")
        return
    try:
        old = json.load(open(out + "/stats.json", encoding="utf8"))
    except Exception:
        old = {}
    now, res, err = int(time.time()), {"days": old.get("days", {})}, []
    since = (datetime.datetime.now(datetime.timezone.utc).date() - datetime.timedelta(days=29)).isoformat()
    try:
        acc = account(token)
        for k, v, p in groups(token, acc, "date", since, "date_ASC", 60):
            res["days"][k] = [v, p]
        res["ok"] = now
        for name, dim in (("country", "countryName"), ("ref", "refererHost"), ("device", "deviceType"), ("path", "requestPath")):
            try:
                res[name] = groups(token, acc, dim, since, "count_DESC")
            except Exception as e:
                err.append(str(e))
                res[name] = old.get(name, [])
    except Exception as e:
        err.append(str(e) or type(e).__name__)
        res = {**old, "days": res["days"]}
    res["days"] = dict(sorted(res["days"].items())[-400:])
    res.update(at=now, err=[x.replace(token, "***") for x in err])
    json.dump(res, open(out + "/stats.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    print("days", len(res["days"]), "errors", res["err"])


if __name__ == "__main__":
    main(sys.argv[1])

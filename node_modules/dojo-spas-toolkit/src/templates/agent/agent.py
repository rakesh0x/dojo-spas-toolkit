from dojo import DojoClient

class Agent:
    def act(self, obs):
        # TODO: your policy here
        return {"action": "noop"}

def run():
    client = DojoClient()
    agent = Agent()

    obs = client.reset()
    done = False

    while not done:
        action = agent.act(obs)
        obs, reward, done, info = client.step(action)
